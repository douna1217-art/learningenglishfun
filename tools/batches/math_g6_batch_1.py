"""Grade 6 Math, batch 1: eleven books so every Grade 6 unit 1 to 8 has at least four (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_g6_batch_1.py ; then register.

Rules the pictures follow: every number in the text is drawn exactly; what happens is drawn; two parts are split
clearly and labelled; a total the page needs is repeated on that page; only the numbers that matter are highlighted;
nothing dashed or see-through."""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line

TEMPLATE = "dividing-fractions-by-fractions"
GRADE, BAND, MINUTES = "Grade 6", "Fluent Reader", "12 min"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC, SAND = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb", "#f7efd9"
P = "#5b3fc4"
INK = "#2c2933"
RED = "#e64a4a"
OLD, NEW = "#4a90d9", "#f39c34"
TB, TO, TG, TV, TY = "#cfe3f7", "#fde0bf", "#d4efc4", "#e3d8f7", "#fff0a8"


def card(x, y, w, h, t, size=30, fill="#ffffff", c=P):
    return rect(x, y, w, h, fill, "#b8b0c8", 3, 12) + text(x + w // 2, y + h // 2 + size // 3, t, size, c)


def check(x, y, c="#2e9a4a"):
    return '<path d="M%d,%d l14,16 l28,-34" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' % (x, y, c)


def arrow(x1, y1, x2, y2, c=P, w=5):
    import math
    a = math.atan2(y2 - y1, x2 - x1)
    hx, hy = x2 - 16 * math.cos(a), y2 - 16 * math.sin(a)
    px, py = 8 * math.sin(a), -8 * math.cos(a)
    return line(x1, y1, hx, hy, c, w) + poly([(x2, y2), (hx + px, hy + py), (hx - px, hy - py)], c, c, 1)


def gridbg(x, y, cols, rows, u, c="#d8d2e6"):
    out = ""
    for i in range(cols + 1):
        out += line(x + i * u, y, x + i * u, y + rows * u, c, 1.5)
    for j in range(rows + 1):
        out += line(x, y + j * u, x + cols * u, y + j * u, c, 1.5)
    return out


def sq_corner(x, y, s=14, dx=1, dy=-1):
    return poly([(x, y + dy * s), (x + dx * s, y + dy * s), (x + dx * s, y)], "none", INK, 2.5)


# ================================================================ 1  Unit 1: Turn a Parallelogram into a Rectangle
U = 36
X0, Y0 = 70, 380
B, H, S = 8, 5, 3        # base, height, slant offset in units


def para(fill=TB, cut=False, moved=False, gap=0):
    """the parallelogram; cut separates the left triangle (shifted left by gap); moved puts it on the right"""
    tl, tr = (X0 + S * U, Y0 - H * U), (X0 + (S + B) * U, Y0 - H * U)
    br, bl = (X0 + B * U, Y0), (X0, Y0)
    foot = (X0 + S * U, Y0)
    if not cut and not moved:
        return poly([bl, tl, tr, br], fill, INK, 4)
    out = poly([foot, tl, tr, br], fill, INK, 4)
    if moved:
        out += poly([(br[0], br[1]), (tr[0], tr[1]), (br[0] + S * U, br[1])], TO, INK, 4)
    else:
        out += poly([(bl[0] - gap, bl[1]), (tl[0] - gap, tl[1]), (foot[0] - gap, foot[1])], TO, INK, 4)
    return out


def height_line(x=X0 + S * U, c=RED):
    return line(x, Y0 - H * U, x, Y0, c, 4) + sq_corner(x, Y0, 14, 1, -1)


def base_label(t="base 8", x0=X0, w=B * U):
    return text(x0 + w / 2, Y0 + 36, t, 26, P)


def h_label(t="height 5", x=X0 + S * U):
    return text(x + 12, Y0 - H * U / 2 + 8, t, 24, RED, anchor="start")


ZOE = lambda x=640: kid(x, 450, "#e65a7a", long_hair=True)

BOOKS["turn-a-parallelogram-into-a-rectangle"] = dict(
    title="Turn a Parallelogram into a Rectangle", subtitle="Cut, Slide, and Find the Area", game="gift-workshop", after="area-of-triangles-and-polygons",
    focus=["parallelogram", "rectangle", "base", "height", "area", "square units"],
    pages=[
        "Zoe made a gift tag shaped like a parallelogram. Its base was 8 units, and its height was 5 units.",
        "The slanted sides cut some squares into pieces, so counting squares was hard.",
        "Zoe cut a triangle off the left side, straight down along the height.",
        "She slid the triangle to the right side. Now the shape was a rectangle!",
        "The rectangle was 8 units long and 5 units tall. 8 times 5 is 40 square units.",
        "Nothing was lost and nothing was added. So the parallelogram also had an area of 40 square units. Its area is base times height.",
        "A smaller tag had a base of 6 units and a height of 4 units. 6 times 4 is 24 square units.",
    ],
    art=[
        svg(para(moved=True), gridbg(X0 + S * U, Y0 - H * U, B, H, U, "#9a90b0"), base_label("8", X0 + S * U), text(X0 + (B + S) * U + 14, Y0 - H * U / 2 + 8, "5", 26, P, anchor="start"),
            text(260, 470, "8 × 5 = 40", 30, P), ZOE(), bg=PINK),
        svg(para(), height_line(), base_label(), h_label(), ZOE(), bg=PINK),
        svg(para(), gridbg(X0, Y0 - H * U, B + S, H, U, "#9a90b0"), ZOE(), bg=PINK),
        svg(para(cut=True, gap=30), height_line(), text(X0 + 20, Y0 + 36, "cut", 24, NEW), ZOE(), bg=PINK),
        svg(para(moved=True), arrow(X0 + 60, Y0 - 210, X0 + B * U + 60, Y0 - 210, NEW), text(X0 + B * U / 2 + 60, Y0 - 222, "slide", 24, NEW), ZOE(), bg=PINK),
        svg(para(moved=True), gridbg(X0 + S * U, Y0 - H * U, B, H, U, "#9a90b0"), base_label("8 units", X0 + S * U), text(X0 + (B + S) * U + 14, Y0 - H * U / 2 + 8, "5", 26, P, anchor="start"),
            text(260, 470, "8 × 5 = 40 square units", 28, P), ZOE(), bg=PINK),
        svg(para(), height_line(), base_label(), h_label(), card(120, 30, 300, 60, "area = base × height", 24, c=INK), text(260, 470, "8 × 5 = 40", 30, P), ZOE(), bg=PINK),
        svg(gridbg(X0, Y0 - 4 * U, 9, 4, U), poly([(X0, Y0), (X0 + 3 * U, Y0 - 4 * U), (X0 + 9 * U, Y0 - 4 * U), (X0 + 6 * U, Y0)], TB, INK, 4),
            line(X0 + 3 * U, Y0 - 4 * U, X0 + 3 * U, Y0, RED, 4), sq_corner(X0 + 3 * U, Y0), text(X0 + 3 * U, Y0 + 36, "base 6", 26, P),
            text(X0 + 3 * U + 12, Y0 - 2 * U + 8, "height 4", 24, RED, anchor="start"), text(260, 470, "6 × 4 = 24", 30, P), ZOE(), bg=PINK),
    ],
    comprehension=[
        Q("What shape was Zoe's gift tag?", "a parallelogram", "a perfect circle", "a small triangle", 1, LOOK(1), "Zoe made a gift tag shaped like a parallelogram."),
        Q("Why was counting squares hard?", "the slanted sides cut squares", "the tag was much too small", "the squares were all blue", 2, LOOK(2),
          "The slanted sides cut some squares into pieces."),
        Q("What did Zoe cut off?", "a triangle", "a circle", "a square", 3, LOOK(3), "Zoe cut a triangle off the left side."),
        Q("What was the area of the rectangle?", "40 square units", "13 square units", "26 square units", 5, LOOK(5), "8 times 5 is 40 square units."),
        Q("What was the area of the smaller tag?", "24 square units", "10 square units", "20 square units", 7, LAST, "6 times 4 is 24 square units."),
    ],
    grammar=[
        Q("She ___ the triangle to the right side.", "slid", "slided", "slidden", 4, LOOK(4), "Slide becomes slid in the past.",
          T("Some action words change in the past. <b>Slide</b> becomes <b>slid</b>.", "有些动词过去式不规则，<b>slide</b> 变成 <b>slid</b>。")),
        Q("Nothing was lost ___ nothing was added.", "and", "but", "so", 6, LOOK(6), "And joins two ideas that go together.",
          T("<b>And</b> joins two ideas that go <b>together</b>.", "<b>and</b> 把两个并列的意思连在一起。")),
        Q("Which word describes the sides?", "slanted", "pieces", "counting", 2, LOOK(2), "Slanted tells what kind of sides.",
          T("A <b>describing word</b> tells what kind, like <b>slanted</b> sides.", "<b>形容词</b>说明是什么样的，比如 <b>slanted</b> sides（斜的边）。")),
    ],
    vocabulary=[
        Q("‘Parallelogram’ means ___.", "a shape with two pairs of parallel sides", "a flat shape with only three straight sides", "a round shape with no corners at all", 1, LOOK(1),
          "Zoe's tag was a parallelogram."),
        Q("‘Height’ means ___.", "the straight up distance", "the slanted side length", "the long bottom side", 3, LOOK(3), "She cut straight down along the height."),
        Q("‘Slid’ means ___.", "moved smoothly", "cut in half", "turned upside down", 4, LOOK(4), "She slid the triangle to the right side."),
    ],
)


# ================================================================ 2  Unit 1: Area of a House Shape
HU = 28
HX, HY = 80, 410          # bottom-left corner of the house


def house(split=0, fill_r=TB, fill_t=TO, box=False):
    """10 x 6 rectangle with a 10 base, 4 high triangle roof; split lifts the roof"""
    w, h, r = 10 * HU, 6 * HU, 4 * HU
    top = HY - h - split
    out = rect(HX, HY - h, w, h, fill_r, INK, 4, 0)
    if box:
        out += rect(HX, top - r, w, r, "#ffffff", INK, 3, 0)
        out += poly([(HX, top), (HX + w / 2, top - r), (HX, top - r)], "#ffffff", INK, 2)
    out += poly([(HX, top), (HX + w, top), (HX + w / 2, top - r)], fill_t, INK, 4)
    return out


OMAR = lambda x=640: kid(x, 450, "#3a7ac0")

BOOKS["area-of-a-house-shape"] = dict(
    title="Area of a House Shape", subtitle="Split It, Find Each Part, Add", game="gift-workshop", after="turn-a-parallelogram-into-a-rectangle",
    focus=["rectangle", "triangle", "area", "split", "half", "square units"],
    pages=[
        "Omar drew the front of a toy house. It was a rectangle with a triangle roof on top.",
        "To find the whole area, he split the shape into two parts, a rectangle and a triangle.",
        "The rectangle was 10 units wide and 6 units tall. 10 times 6 is 60 square units.",
        "The roof triangle had a base of 10 and a height of 4. A box around it would be 10 times 4, or 40.",
        "The triangle is half of that box. Half of 40 is 20 square units.",
        "Then he added the parts. 60 plus 20 is 80 square units for the whole house.",
        "Split a tricky shape into shapes you know. Find each area, then add them up.",
    ],
    art=[
        svg(house(), text(HX + 140, HY - 76, "60", 32, INK), text(HX + 140, HY - 188, "20", 28, INK), text(220, 470, "60 + 20 = 80", 30, P), OMAR(), bg=SAND),
        svg(house(), OMAR(), bg=SAND),
        svg(house(split=40), text(HX + 300, HY - 76, "rectangle", 24, OLD, anchor="start"), text(HX + 300, HY - 230, "triangle", 24, NEW, anchor="start"), OMAR(), bg=SAND),
        svg(house(split=40, fill_t="#ffffff"), text(HX + 140, HY + 36, "10", 26, P), text(HX - 14, HY - 76, "6", 26, P, anchor="end"),
            text(HX + 140, HY - 76, "10 × 6 = 60", 28, INK), OMAR(), bg=SAND),
        svg(house(split=40, fill_r="#ffffff", box=True), text(HX + 140, HY - 168 - 40 + 30, "base 10", 22, P), text(HX + 292, HY - 264, "4", 26, P, anchor="start"),
            text(220, 470, "10 × 4 = 40", 30, P), OMAR(), bg=SAND),
        svg(house(split=40, fill_r="#ffffff", box=True), text(HX + 300, HY - 230, "half of 40", 24, NEW, anchor="start"), text(HX + 300, HY - 196, "= 20", 26, NEW, anchor="start"),
            OMAR(), bg=SAND),
        svg(house(), text(HX + 140, HY - 76, "60", 32, INK), text(HX + 140, HY - 188, "20", 28, INK), text(220, 470, "60 + 20 = 80 square units", 26, P), OMAR(), bg=SAND),
        svg(card(40, 30, 160, 70, "split", 30), arrow(205, 65, 235, 65), card(240, 30, 160, 70, "find each", 26), arrow(405, 65, 435, 65), card(440, 30, 120, 70, "add", 30),
            house(split=0), OMAR(), bg=SAND),
    ],
    comprehension=[
        Q("What did Omar draw?", "the front of a toy house", "a map of his whole town", "the side of a big barn", 1, LOOK(1), "Omar drew the front of a toy house."),
        Q("What were the two parts?", "a rectangle and a triangle", "two small squares", "a circle and a triangle", 2, LOOK(2), "He split the shape into a rectangle and a triangle."),
        Q("What was the area of the rectangle?", "60 square units", "16 square units", "40 square units", 3, LOOK(3), "10 times 6 is 60."),
        Q("What was the area of the roof?", "20 square units", "40 square units", "14 square units", 5, LOOK(5), "Half of 40 is 20 square units."),
        Q("What was the area of the whole house?", "80 square units", "60 square units", "100 square units", 6, LOOK(6), "60 plus 20 is 80."),
    ],
    grammar=[
        Q("Omar ___ the front of a toy house.", "drew", "drawed", "drawn", 1, LOOK(1), "Draw becomes drew in the past.",
          T("Some action words change in the past. <b>Draw</b> becomes <b>drew</b>.", "<b>draw</b>（画）的过去式是 <b>drew</b>。")),
        Q("He split the shape ___ two parts.", "into", "onto", "upon", 2, LOOK(2), "Split into tells the parts.",
          T("<b>Split into</b> tells the <b>parts</b> something is broken into.", "<b>split into</b> 表示分成哪些<b>部分</b>。")),
        Q("Which word joins the two steps?", "then", "tricky", "house", 7, LAST, "Then tells what comes next.",
          T("<b>Then</b> tells what comes <b>next</b> in a list of steps.", "<b>then</b> 表示<b>接下来</b>的一步。")),
    ],
    vocabulary=[
        Q("‘Split’ means ___.", "break into parts", "put back together", "draw a new roof", 2, LOOK(2), "He split the shape into two parts."),
        Q("‘Half’ means ___.", "one of two equal parts", "two of four parts", "the whole thing", 5, LOOK(5), "The triangle is half of that box."),
        Q("‘Tricky’ means ___.", "hard to figure out", "very easy to do", "shaped like a house", 7, LAST, "Split a tricky shape into shapes you know."),
    ],
)


# ================================================================ 3  Unit 2: Lemonade Ratios
def jar(x, y, c, label=None):
    out = rect(x, y, 34, 46, c, INK, 2.5, 6) + rect(x + 4, y - 6, 26, 8, "#ffffff", INK, 2, 3)
    return out


def cups_row(x, y, n_l, n_w, gap=40):
    out = "".join(jar(x + i * gap, y, TY) for i in range(n_l))
    out += "".join(jar(x + i * gap, y + 70, TB) for i in range(n_w))
    return out + text(x - 14, y + 32, "lemon", 20, "#b08a00", anchor="end") + text(x - 14, y + 102, "water", 20, OLD, anchor="end")


def rtable(rows, hi=None, x=90, y=90):
    out = card(x, y, 120, 46, "lemon", 22, TY, INK) + card(x + 130, y, 120, 46, "water", 22, TB, INK)
    for i, (a, b) in enumerate(rows):
        f = "#fff1d6" if hi == i else "#ffffff"
        out += card(x, y + 54 * (i + 1), 120, 46, str(a), 26, f, INK) + card(x + 130, y + 54 * (i + 1), 120, 46, str(b), 26, f, INK)
    return out


LILY = lambda x=650: kid(x, 450, "#f4b942", long_hair=True)
BRO = lambda x=580: kid(x, 450, "#3aa06a", s=0.85)

BOOKS["lemonade-ratios"] = dict(
    title="Lemonade Ratios", subtitle="Same Taste, Bigger Jug", game="ratio-carnival", after="understanding-ratios",
    focus=["ratio", "doubled", "tripled", "ratio table", "same", "multiply"],
    pages=[
        "Lily's lemonade recipe used 2 cups of lemon juice for every 3 cups of water. The ratio was 2 to 3.",
        "For a bigger jug, she doubled both parts. That made 4 cups of lemon juice and 6 cups of water.",
        "It tasted the same, because 4 to 6 is an equal ratio to 2 to 3.",
        "For the class party, she tripled the recipe. That made 6 cups of lemon juice and 9 cups of water.",
        "Lily made a ratio table. Each row multiplies both numbers by the same number.",
        "Her brother mixed 4 cups of lemon juice with 4 cups of water. It was too sour, because he did not keep the ratio.",
        "Equal ratios keep the taste the same. Multiply both parts by the same number.",
    ],
    art=[
        svg(rtable([(2, 3), (4, 6), (6, 9), (8, 12)]), text(370, 230, "× 2", 26, P), text(370, 284, "× 3", 26, P), text(370, 338, "× 4", 26, P), LILY(), bg=CREAM),
        svg(cups_row(150, 160, 2, 3), text(280, 360, "2 to 3", 34, P), LILY(), bg=CREAM),
        svg(cups_row(150, 160, 4, 6), text(280, 360, "4 to 6", 34, P), text(190, 400, "2 × 2 = 4", 24, INK), text(370, 400, "3 × 2 = 6", 24, INK), LILY(), bg=CREAM),
        svg(cups_row(150, 160, 4, 6), text(280, 360, "4 to 6 = 2 to 3", 32, P), check(255, 420), LILY(), bg=CREAM),
        svg(cups_row(110, 160, 6, 9), text(280, 360, "6 to 9", 34, P), text(190, 400, "2 × 3 = 6", 24, INK), text(370, 400, "3 × 3 = 9", 24, INK), LILY(), bg=CREAM),
        svg(rtable([(2, 3), (4, 6), (6, 9)], hi=2), text(370, 230, "× 2", 26, P), text(370, 284, "× 3", 26, P), LILY(), bg=CREAM),
        svg(cups_row(150, 160, 4, 4), text(280, 360, "4 to 4", 34, RED), text(280, 400, "too sour", 26, RED), BRO(), LILY(670), bg=CREAM),
        svg(card(60, 120, 440, 80, "2 : 3 = 4 : 6 = 6 : 9", 34, c=INK), text(280, 270, "multiply both parts by the same number", 22, P), LILY(), bg=CREAM),
    ],
    comprehension=[
        Q("How much water went with 2 cups of lemon juice?", "3 cups", "2 cups", "4 cups", 1, LOOK(1), "2 cups of lemon juice for every 3 cups of water."),
        Q("What did Lily do for a bigger jug?", "she doubled both parts", "she added only water", "she used less lemon", 2, LOOK(2), "She doubled both parts."),
        Q("How much water did the party recipe use?", "9 cups", "6 cups", "5 cups", 4, LOOK(4), "6 cups of lemon juice and 9 cups of water."),
        Q("What does each row of the table do?", "multiplies both numbers", "adds 1 to each number", "doubles only one number", 5, LOOK(5),
          "Each row multiplies both numbers by the same number."),
        Q("Why was her brother's lemonade too sour?", "he did not keep the ratio", "he used too much water", "he forgot the lemon juice", 6, LOOK(6),
          "He did not keep the ratio."),
    ],
    grammar=[
        Q("It ___ the same.", "tasted", "tastes ago", "tasting", 3, LOOK(3), "Taste adds d in the past.",
          T("Words that end in <b>e</b> just add <b>d</b> in the past, like <b>taste</b> and <b>tasted</b>.", "以 <b>e</b> 结尾的动词过去式直接加 <b>d</b>：<b>taste</b> → <b>tasted</b>。")),
        Q("Which word shows the recipe belongs to Lily?", "Lily's", "Lilys", "Lily", 1, LOOK(1), "Lily's shows the recipe is hers.",
          T("Add <b>'s</b> to a name to show something <b>belongs</b> to that person, like <b>Lily's</b> recipe.", "名字加 <b>'s</b> 表示<b>属于</b>，比如 <b>Lily's</b> recipe。")),
        Q("It was ___ sour.", "too", "two", "to", 6, LOOK(6), "Too means more than you want.",
          T("<b>Too</b> means <b>more than you want</b>. Do not mix it up with <b>to</b> or <b>two</b>.", "<b>too</b> 表示<b>太</b>，不要和 <b>to</b>、<b>two</b> 混淆。")),
    ],
    vocabulary=[
        Q("‘Ratio’ means ___.", "how two amounts compare", "the total of everything", "a cup of lemonade", 1, LOOK(1), "The ratio was 2 to 3."),
        Q("‘Doubled’ means ___.", "made 2 times as much", "made half as much", "made 3 times as much", 2, LOOK(2), "She doubled both parts, 2 became 4."),
        Q("‘Sour’ means ___.", "tasting sharp like lemon", "tasting sweet like sugar", "tasting salty like chips", 6, LOOK(6), "It was too sour."),
    ],
)


# ================================================================ 4  Unit 2: Part to Part, Part to Whole
def marble(x, y, c, r=16):
    return circle(x, y, r, c, "#2c2933", 2) + circle(x - 5, y - 5, 4, "#ffffff", "#ffffff", 0)


def marbles(x, y, n_r, n_b, per=8, gap=38):
    out = ""
    for i in range(n_r + n_b):
        c = RED if i < n_r else OLD
        out += marble(x + (i % per) * gap, y + (i // per) * gap, c)
    return out


def bigjar(x, y, w, h):
    return rect(x, y, w, h, "#f4f8fb", "#8aa0b8", 4, 24) + rect(x + 20, y - 16, w - 40, 18, "#c8b090", "#8a6a3a", 3, 4)


KAI = lambda x=650: kid(x, 450, "#c0563a")

BOOKS["part-to-part-part-to-whole"] = dict(
    title="Part to Part, Part to Whole", subtitle="Two Ways to Write a Ratio", game="ratio-carnival", after="ratio-tables-and-double-number-lines",
    focus=["ratio", "part", "whole", "compares", "altogether", "total"],
    pages=[
        "Kai had a jar with 3 red marbles and 5 blue marbles.",
        "Red to blue is 3 to 5. That ratio compares one part to the other part.",
        "Altogether there were 8 marbles, because 3 plus 5 is 8. That is the whole.",
        "Red to all the marbles is 3 to 8. So 3/8 of the marbles were red.",
        "Blue to all the marbles is 5 to 8. So 5/8 of the marbles were blue.",
        "Then Kai filled a bigger jar with the same ratio and 16 marbles in all. 6 were red and 10 were blue.",
        "Part to part compares two groups. Part to whole compares one group to the total.",
    ],
    art=[
        svg(bigjar(80, 140, 340, 120), marbles(110, 180, 3, 5), text(250, 320, "3 to 5", 30, P), text(250, 360, "3 out of 8", 30, INK), KAI(), bg=BLUE),
        svg(bigjar(80, 140, 340, 120), marbles(110, 180, 3, 5), text(250, 320, "3 red, 5 blue", 28, INK), KAI(), bg=BLUE),
        svg(marbles(80, 180, 3, 0), marbles(240, 180, 0, 5), text(118, 250, "3 red", 24, RED), text(316, 250, "5 blue", 24, OLD), text(250, 320, "red to blue = 3 to 5", 28, P), KAI(), bg=BLUE),
        svg(marbles(110, 180, 3, 5), "".join(text(110 + i * 38, 225, str(i + 1), 18, INK) for i in range(8)), text(250, 300, "3 + 5 = 8 in all", 28, P), KAI(), bg=BLUE),
        svg(marbles(110, 180, 3, 5), rect(90, 158, 116, 44, "none", RED, 4, 10), text(250, 290, "red to all = 3 to 8", 28, P), text(250, 340, "3/8 are red", 28, RED), KAI(), bg=BLUE),
        svg(marbles(110, 180, 3, 5), rect(204, 158, 192, 44, "none", OLD, 4, 10), text(250, 290, "blue to all = 5 to 8", 28, P), text(250, 340, "5/8 are blue", 28, OLD), KAI(), bg=BLUE),
        svg(bigjar(60, 120, 360, 140), marbles(96, 160, 6, 10), text(240, 320, "6 red, 10 blue, 16 in all", 26, INK), text(240, 360, "6 to 10 = 3 to 5", 26, P), KAI(), bg=BLUE),
        svg(card(40, 110, 230, 90, "", 10), text(155, 145, "part to part", 22, P), text(155, 182, "3 to 5", 28, INK),
            card(300, 110, 230, 90, "", 10), text(415, 145, "part to whole", 22, P), text(415, 182, "3 to 8", 28, INK), KAI(), bg=BLUE),
    ],
    comprehension=[
        Q("How many red marbles were in the jar?", "three", "five", "eight", 1, LOOK(1), "Kai had 3 red marbles and 5 blue marbles."),
        Q("What is the ratio of red to blue?", "3 to 5", "5 to 3", "3 to 8", 2, LOOK(2), "Red to blue is 3 to 5."),
        Q("How many marbles were there altogether?", "eight", "five", "fifteen", 3, LOOK(3), "3 plus 5 is 8."),
        Q("What fraction of the marbles were blue?", "5/8", "3/8", "5/3", 5, LOOK(5), "5/8 of the marbles were blue."),
        Q("How many red marbles were in the bigger jar?", "six", "ten", "three", 6, LOOK(6), "6 were red and 10 were blue."),
    ],
    grammar=[
        Q("Kai ___ a bigger jar.", "filled", "filed", "fills ago", 6, LOOK(6), "Fill adds ed in the past.",
          T("Many action words add <b>ed</b> in the past, like <b>fill</b> and <b>filled</b>.", "很多动词过去式加 <b>ed</b>：<b>fill</b> → <b>filled</b>。")),
        Q("There ___ 8 marbles.", "were", "was", "is", 3, LOOK(3), "Were goes with more than one in the past.",
          T("Use <b>were</b> for <b>more than one</b> thing in the past, like there <b>were</b> 8 marbles.", "过去时复数用 <b>were</b>，比如 there <b>were</b> 8 marbles。")),
        Q("Which word means more than one group?", "groups", "groupes", "group", 7, LAST, "Group adds s.",
          T("Most naming words add <b>s</b>, like <b>group</b> and <b>groups</b>.", "大多数名词加 <b>s</b> 变复数：<b>group</b> → <b>groups</b>。")),
    ],
    vocabulary=[
        Q("‘Whole’ means ___.", "all of it together", "just one small part", "only the red ones", 3, LOOK(3), "8 marbles in all is the whole."),
        Q("‘Altogether’ means ___.", "counting everything", "taking some away", "only counting the blue", 3, LOOK(3), "Altogether there were 8 marbles."),
        Q("‘Compares’ means ___.", "looks at how two things differ", "puts all the things in a jar", "counts the marbles one by one", 2, LOOK(2),
          "That ratio compares one part to the other part."),
    ],
)


# ================================================================ 5  Unit 3: Which Is the Better Buy?
def juice(x, y, c="#f39c34"):
    return rect(x, y, 30, 48, c, INK, 2, 4) + rect(x + 6, y + 14, 18, 18, "#ffffff", INK, 1.5, 3) + line(x + 20, y, x + 26, y - 12, "#c0392b", 3)


def pack(x, y, n, price, c="#f39c34"):
    w = n * 36 + 24
    out = rect(x, y, w, 80, "#fff8ec", "#8a6a3a", 3, 10) + "".join(juice(x + 14 + i * 36, y + 18, c) for i in range(n))
    return out + card(x + w / 2 - 60, y + 92, 120, 46, price, 24, "#ffffff", INK)


MAYA = lambda x=650: kid(x, 450, "#9a6ad0", long_hair=True)

BOOKS["which-is-the-better-buy"] = dict(
    title="Which Is the Better Buy?", subtitle="Comparing Unit Prices", game="night-market", after="unit-rates",
    focus=["unit price", "better buy", "divided", "cost", "less", "pack"],
    pages=[
        "At the night market, Maya wanted juice boxes. A 3 pack cost $4.50, and a 5 pack cost $7.00.",
        "Which was the better buy? Maya found the cost of one box in each pack. That is called the unit price.",
        "$4.50 divided by 3 is $1.50. One box in the small pack cost $1.50.",
        "$7.00 divided by 5 is $1.40. One box in the big pack cost $1.40.",
        "$1.40 is less than $1.50. So each box in the 5 pack cost 10 cents less, and the 5 pack was the better buy.",
        "But Maya only needed 3 boxes for her family. She chose the 3 pack and spent less money in all.",
        "To compare prices, find the unit price, the cost for one. The better buy has the lower unit price.",
    ],
    art=[
        svg(pack(40, 120, 3, "$4.50"), pack(250, 120, 5, "$7.00"), text(110, 320, "$1.50 each", 24, INK), text(360, 320, "$1.40 each", 24, "#2e9a4a"), MAYA(), bg=LILAC),
        svg(pack(40, 120, 3, "$4.50"), pack(250, 120, 5, "$7.00"), text(110, 300, "3 pack", 24, P), text(360, 300, "5 pack", 24, P), MAYA(), bg=LILAC),
        svg(pack(40, 120, 3, "$4.50"), pack(250, 120, 5, "$7.00"), text(250, 330, "cost of 1 box = ?", 28, P), MAYA(), bg=LILAC),
        svg(pack(140, 120, 3, "$4.50"), text(200, 310, "$4.50 ÷ 3 = $1.50", 30, INK), text(200, 350, "for 1 box", 24, P), MAYA(), bg=LILAC),
        svg(pack(100, 120, 5, "$7.00"), text(200, 310, "$7.00 ÷ 5 = $1.40", 30, INK), text(200, 350, "for 1 box", 24, P), MAYA(), bg=LILAC),
        svg(card(40, 120, 200, 80, "$1.50", 34, c=INK), card(280, 120, 200, 80, "$1.40", 34, "#e4f6e0", "#2e9a4a"), text(140, 240, "3 pack", 24, P), text(380, 240, "5 pack", 24, P),
            text(260, 300, "10 cents less", 26, "#2e9a4a"), check(355, 380), MAYA(), bg=LILAC),
        svg(pack(140, 120, 3, "$4.50"), text(200, 310, "3 boxes for her family", 24, INK), text(200, 350, "$4.50 is less than $7.00", 24, P), MAYA(), bg=LILAC),
        svg(card(60, 120, 400, 80, "unit price = cost for 1", 30, c=INK), text(260, 260, "lower unit price = better buy", 24, P), MAYA(), bg=LILAC),
    ],
    comprehension=[
        Q("How much did the 3 pack cost?", "$4.50", "$7.00", "$1.50", 1, LOOK(1), "A 3 pack cost $4.50."),
        Q("What is the unit price?", "the cost of one", "the cost of all", "the size of a box", 2, LOOK(2), "Maya found the cost of one box in each pack."),
        Q("How much was one box in the big pack?", "$1.40", "$1.50", "$1.75", 4, LOOK(4), "$7.00 divided by 5 is $1.40."),
        Q("Which pack was the better buy?", "the 5 pack", "the 3 pack", "they were equal", 5, LOOK(5), "The 5 pack was the better buy."),
        Q("Why did Maya choose the 3 pack?", "she needed only 3", "it was the better buy", "the big pack was gone", 6, LOOK(6), "Maya only needed 3 boxes."),
    ],
    grammar=[
        Q("She ___ the 3 pack.", "chose", "choosed", "chosen", 6, LOOK(6), "Choose becomes chose in the past.",
          T("Some action words change in the past. <b>Choose</b> becomes <b>chose</b>.", "<b>choose</b> 的过去式是 <b>chose</b>。")),
        Q("$1.40 is ___ than $1.50.", "less", "least", "lesser", 5, LOOK(5), "Less compares two amounts.",
          T("Use <b>less than</b> to compare two amounts.", "比较两个数量用 <b>less than</b>。")),
        Q("Which word asks to pick one?", "Which", "Where", "When", 2, LOOK(2), "Which asks you to choose.",
          T("<b>Which</b> asks you to <b>choose</b> from a few things.", "<b>which</b> 用来问从几样中<b>选哪一个</b>。")),
    ],
    vocabulary=[
        Q("‘Better buy’ means ___.", "you pay less for each one", "the pack that looks the best", "the pack with the most color", 5, LOOK(5),
          "The 5 pack was the better buy, $1.40 for each box."),
        Q("‘Cost’ means ___.", "the price you pay", "the size of a pack", "the name of a shop", 1, LOOK(1), "A 3 pack cost $4.50."),
        Q("‘Spent’ means ___.", "paid money", "saved money", "lost money", 6, LOOK(6), "She spent less money in all."),
    ],
)


# ================================================================ fraction strips (Unit 4)
SW = 150
SG = 20


def strip(x, y, parts, fills, w=SW, h=50, labels=None):
    pw = w / parts
    out = ""
    for i in range(parts):
        out += rect(x + i * pw, y, pw, h, fills[i] if i < len(fills) else "#ffffff", INK, 2.5, 0)
        if labels:
            out += text(x + i * pw + pw / 2, y + h / 2 + 8, labels, 18, INK)
    return out + rect(x, y, w, h, "none", INK, 4, 2)


GC = [TO, TB, TG, TV]


def three_strips(groups=False, y=170):
    out = ""
    for k in range(3):
        fills = [GC[(k * 4 + i) // 3] if groups else "#ffffff" for i in range(4)]
        out += strip(30 + k * (SW + SG), y, 4, fills, h=60, labels="1/4")
        out += text(30 + k * (SW + SG) + SW / 2, y - 14, "1 whole", 20, P)
    return out


BEN = lambda x=640: kid(x, 450, "#3a7ac0")

BOOKS["how-many-three-fourths-in-3"] = dict(
    title="How Many Three Fourths in 3?", subtitle="Dividing a Whole Number by a Fraction", game="forest-camp", after="dividing-fractions-by-fractions",
    focus=["divided", "fourths", "groups", "fit", "fraction", "checked"],
    pages=[
        "Ben had 3 meters of rope at camp. Each tent tie needed 3/4 of a meter. How many ties could he make?",
        "That is 3 divided by 3/4. The question asks how many 3/4s fit in 3.",
        "Ben drew 3 strips, one for each meter, and cut each one into fourths. That made 12 fourths.",
        "Each tie used 3 fourths. Ben colored the fourths in groups of 3.",
        "He counted 4 groups. So 3 divided by 3/4 is 4, and Ben could make 4 ties.",
        "Ben checked his answer. 4 groups of 3/4 is 12/4, and 12/4 is the same as 3.",
        "To divide by a fraction, ask how many of that fraction fit inside.",
    ],
    art=[
        svg(three_strips(True), text(260, 300, "3 ÷ 3/4 = 4", 32, P), BEN(), bg=GREEN),
        svg(rect(60, 200, 420, 14, "#c8a060", "#8a6a3a", 2, 7), text(270, 180, "3 meters of rope", 26, P), text(270, 270, "each tie = 3/4 meter", 24, INK), BEN(), bg=GREEN),
        svg(card(100, 150, 340, 80, "3 ÷ 3/4 = ?", 38, c=INK), text(270, 290, "how many 3/4s fit in 3?", 26, P), BEN(), bg=GREEN),
        svg(three_strips(False), text(260, 300, "12 fourths", 30, P), BEN(), bg=GREEN),
        svg(three_strips(True), text(260, 300, "groups of 3 fourths", 28, P), BEN(), bg=GREEN),
        svg(three_strips(True), "".join(text(sum(30 + (j // 4) * (SW + SG) + (j % 4 + 0.5) * SW / 4 for j in range(3 * k, 3 * k + 3)) / 3, 270, str(k + 1), 28, INK) for k in range(4)),
            text(260, 320, "4 groups, 3 ÷ 3/4 = 4", 28, P), BEN(), bg=GREEN),
        svg(card(80, 150, 380, 80, "4 × 3/4 = 12/4 = 3", 34, c=INK), check(245, 300), BEN(), bg=GREEN),
        svg(three_strips(True), text(260, 300, "how many fit inside?", 28, P), BEN(), bg=GREEN),
    ],
    comprehension=[
        Q("How much rope did Ben have?", "3 meters", "4 meters", "12 meters", 1, LOOK(1), "Ben had 3 meters of rope."),
        Q("How much rope did each tie need?", "3/4 of a meter", "1/4 of a meter", "1 whole meter", 1, LOOK(1), "Each tent tie needed 3/4 of a meter."),
        Q("How many fourths did 3 strips make?", "twelve", "three", "four", 3, LOOK(3), "That made 12 fourths."),
        Q("How many ties could Ben make?", "four", "three", "twelve", 5, LOOK(5), "Ben could make 4 ties."),
        Q("What is 12/4 the same as?", "3", "4", "12", 6, LOOK(6), "12/4 is the same as 3."),
    ],
    grammar=[
        Q("Ben ___ the fourths in groups of 3.", "colored", "colorred", "colors ago", 4, LOOK(4), "Color adds ed in the past.",
          T("Many action words add <b>ed</b> in the past, like <b>color</b> and <b>colored</b>.", "很多动词过去式加 <b>ed</b>：<b>color</b> → <b>colored</b>。")),
        Q("How many ties ___ he make?", "could", "can to", "coulds", 1, LOOK(1), "Could asks what is possible.",
          T("<b>Could</b> talks about what is <b>possible</b>.", "<b>could</b> 表示<b>能够</b>、可能。")),
        Q("He cut ___ one into fourths.", "each", "all", "both", 3, LOOK(3), "Each means every single one.",
          T("<b>Each</b> means <b>every one</b>, taken one at a time.", "<b>each</b> 表示<b>每一个</b>。")),
    ],
    vocabulary=[
        Q("‘Fit’ means ___.", "go inside", "cut apart", "tie up", 7, LAST, "Ask how many of that fraction fit inside."),
        Q("‘Fourths’ means ___.", "4 equal parts of a whole", "4 wholes put side by side", "4 strips of rope", 3, LOOK(3), "He cut each one into fourths."),
        Q("‘Checked’ means ___.", "made sure it was right", "wrote a new question", "guessed an answer", 6, LOOK(6), "Ben checked his answer."),
    ],
)


# ================================================================ 7  Unit 4: Trail Mix Bags
def sixths(x, y, shade=0, w=480, labels=True):
    return strip(x, y, 6, [TO] * shade, w=w, h=60, labels="1/6" if labels else None)


def thirds(x, y, shade=0, w=480):
    return strip(x, y, 3, [TG] * shade, w=w, h=60, labels="1/3")


def bag(x, y, c=TO):
    return poly([(x, y), (x + 50, y), (x + 44, y + 60), (x + 6, y + 60)], c, "#8a6a3a", 3) + line(x + 6, y + 10, x + 44, y + 10, "#8a6a3a", 2)


MIA = lambda x=640: kid(x, 450, "#e65a7a", long_hair=True)

BOOKS["trail-mix-bags"] = dict(
    title="Trail Mix Bags", subtitle="Dividing a Fraction by a Fraction", game="forest-camp", after="volume-with-fractional-edge-lengths",
    focus=["pound", "sixths", "divided", "bags", "same as", "pieces"],
    pages=[
        "Mia had 2/3 of a pound of trail mix. She wanted to fill small bags with 1/6 of a pound each.",
        "How many bags could she fill? She needed to find 2/3 divided by 1/6.",
        "Mia drew a strip for 1 pound. She shaded 2/3 of it.",
        "Then she cut the same strip into sixths. The shaded part covered 4 sixths, so 2/3 is the same as 4/6.",
        "Each bag held 1 sixth. 4 sixths fill 4 bags. So 2/3 divided by 1/6 is 4.",
        "Mia checked. 4 bags of 1/6 is 4/6, and 4/6 is the same as 2/3.",
        "When the pieces are different sizes, change them to the same size. Then count how many pieces fit.",
    ],
    art=[
        svg(sixths(40, 140, 4), "".join(bag(60 + i * 90, 260) for i in range(4)), text(260, 380, "2/3 ÷ 1/6 = 4", 30, P), MIA(), bg=SAND),
        svg(poly([(60, 200), (240, 200), (210, 270), (90, 270)], "#ffffff", "#8a6a3a", 4), "".join(circle(90 + (i % 7) * 22, 192 - (i // 7) * 14, 9, ("#a0591a", "#e64a4a", "#f6d28a")[i % 3], "#5a3a1a", 1.5) for i in range(14)),
            text(150, 310, "2/3 pound", 28, NEW), bag(320, 200, "#ffffff"), bag(390, 200, "#ffffff"), bag(460, 200, "#ffffff"), text(420, 310, "1/6 pound each", 24, P), MIA(650), bg=SAND),
        svg(card(100, 150, 340, 80, "2/3 ÷ 1/6 = ?", 38, c=INK), MIA(), bg=SAND),
        svg(text(280, 120, "1 pound", 24, P), thirds(40, 140, 2), text(200, 240, "2/3", 30, "#2e9a4a"), MIA(), bg=SAND),
        svg(text(280, 120, "1 pound", 24, P), thirds(40, 140, 2), sixths(40, 220, 4), text(280, 330, "2/3 = 4/6", 30, P), MIA(), bg=SAND),
        svg(sixths(40, 140, 4), "".join(bag(60 + i * 80, 250) + text(85 + i * 80, 340, str(i + 1), 24, INK) for i in range(4)), text(260, 390, "4 bags", 28, P), MIA(), bg=SAND),
        svg(card(80, 150, 380, 80, "4 × 1/6 = 4/6 = 2/3", 34, c=INK), check(245, 300), MIA(), bg=SAND),
        svg(thirds(40, 140, 2), sixths(40, 220, 4), text(280, 330, "same size pieces, then count", 24, P), MIA(), bg=SAND),
    ],
    comprehension=[
        Q("How much trail mix did Mia have?", "2/3 of a pound", "1/6 of a pound", "4 whole pounds", 1, LOOK(1), "Mia had 2/3 of a pound of trail mix."),
        Q("How much did each bag hold?", "1/6 of a pound", "2/3 of a pound", "1/3 of a pound", 1, LOOK(1), "Small bags with 1/6 of a pound each."),
        Q("What is 2/3 the same as?", "4/6", "2/6", "3/6", 4, LOOK(4), "2/3 is the same as 4/6."),
        Q("How many bags could Mia fill?", "four", "six", "three", 5, LOOK(5), "4 sixths fill 4 bags."),
        Q("How did Mia check?", "4 times 1/6 is 4/6", "she weighed each bag", "she asked her dad", 6, LOOK(6), "4 bags of 1/6 is 4/6."),
    ],
    grammar=[
        Q("She ___ 2/3 of the strip.", "shaded", "shadeed", "shades ago", 3, LOOK(3), "Shade adds d in the past.",
          T("Words that end in <b>e</b> add <b>d</b> in the past, like <b>shade</b> and <b>shaded</b>.", "以 <b>e</b> 结尾的动词过去式加 <b>d</b>：<b>shade</b> → <b>shaded</b>。")),
        Q("Each bag ___ 1 sixth.", "held", "holded", "helded", 5, LOOK(5), "Hold becomes held in the past.",
          T("Some action words change in the past. <b>Hold</b> becomes <b>held</b>.", "<b>hold</b> 的过去式是 <b>held</b>。")),
        Q("Which word means more than one bag?", "bags", "bagz", "bag", 5, LOOK(5), "Bag adds s.",
          T("Most naming words add <b>s</b>, like <b>bag</b> and <b>bags</b>.", "大多数名词加 <b>s</b>：<b>bag</b> → <b>bags</b>。")),
    ],
    vocabulary=[
        Q("‘Pound’ means ___.", "a unit for weight", "a unit for length", "a kind of nut", 1, LOOK(1), "2/3 of a pound of trail mix."),
        Q("‘Same as’ means ___.", "equal to", "bigger than", "less than", 4, LOOK(4), "2/3 is the same as 4/6."),
        Q("‘Trail mix’ means ___.", "a snack of nuts and fruit", "a map of a forest path", "a bag for a long hike", 1, LOOK(1), "Mia filled bags with trail mix."),
    ],
)


# ================================================================ 8  Unit 5: Long Division Step by Step
def longdiv(x, y, steps=0):
    """12 ) 864: steps 1 shows 7, 84, 2; 2 brings down 4; 3 shows 2, 24, 0"""
    d = 40
    out = text(x - 30, y, "12", 40, INK, anchor="end") + line(x - 20, y - 40, x - 20, y + 10, INK, 4) + line(x - 20, y - 40, x + 3 * d + 10, y - 40, INK, 4)
    out += "".join(text(x + 10 + i * d, y, c, 40, INK) for i, c in enumerate("864"))
    if steps >= 1:
        out += text(x + 10 + d, y - 56, "7", 40, P)
        out += text(x + 10, y + 50, "8", 40, INK) + text(x + 10 + d, y + 50, "4", 40, INK) + text(x - 20, y + 50, "−", 36, INK, anchor="end")
        out += line(x - 10, y + 64, x + 2 * d, y + 64, INK, 3) + text(x + 10 + d, y + 104, "2", 40, INK)
    if steps >= 2:
        out += text(x + 10 + 2 * d, y + 104, "4", 40, NEW)
    if steps >= 3:
        out += text(x + 10 + 2 * d, y - 56, "2", 40, P)
        out += text(x + 10 + d, y + 154, "2", 40, INK) + text(x + 10 + 2 * d, y + 154, "4", 40, INK) + text(x - 20, y + 154, "−", 36, INK, anchor="end")
        out += line(x, y + 168, x + 3 * d, y + 168, INK, 3) + text(x + 10 + 2 * d, y + 208, "0", 40, INK)
    return out


def boat(x, y):
    return poly([(x, y), (x + 70, y), (x + 58, y + 22), (x + 12, y + 22)], "#c0563a", "#6a2a1a", 2) + rect(x + 22, y - 18, 26, 18, "#f6d28a", "#8a6a3a", 2, 2)


TOM = lambda x=650: kid(x, 450, "#4fb0b0")

BOOKS["long-division-step-by-step"] = dict(
    title="Long Division Step by Step", subtitle="Divide, Multiply, Subtract, Bring Down", game="crazy-harbor", after="multi-digit-division-standard-algorithm",
    focus=["divide", "multiply", "subtract", "bring down", "equally", "checked"],
    pages=[
        "The harbor had 864 boxes to load onto 12 boats equally. How many boxes would go on each boat?",
        "Tom used long division. 12 does not go into 8, so he looked at the first two digits, 86.",
        "12 goes into 86 seven times. 7 times 12 is 84, and 86 minus 84 is 2.",
        "Next, he brought down the 4 to make 24.",
        "12 goes into 24 two times. 2 times 12 is 24, and 24 minus 24 is 0. No boxes were left over.",
        "So 864 divided by 12 is 72. Each boat got 72 boxes. Tom checked it. 72 times 12 is 864.",
        "Divide, multiply, subtract, then bring down the next digit. Repeat until no digits are left.",
    ],
    art=[
        svg(longdiv(200, 170, 3), text(430, 160, "72 boxes", 28, P, anchor="start"), text(430, 200, "on each boat", 22, INK, anchor="start"), TOM(), bg=BLUE),
        svg("".join(boat(40 + (i % 6) * 90, 140 + (i // 6) * 70) for i in range(12)), text(280, 330, "864 boxes, 12 boats", 28, P), TOM(), bg=BLUE),
        svg(longdiv(200, 170, 0), rect(184, 125, 96, 60, "none", NEW, 4, 8), text(430, 160, "12 into 86", 26, P, anchor="start"), TOM(), bg=BLUE),
        svg(longdiv(200, 170, 1), text(420, 160, "86 ÷ 12 → 7", 24, P, anchor="start"), text(420, 200, "7 × 12 = 84", 24, INK, anchor="start"),
            text(420, 240, "86 − 84 = 2", 24, INK, anchor="start"), TOM(), bg=BLUE),
        svg(longdiv(200, 170, 2), arrow(325, 160, 325, 262, NEW, 4), text(420, 280, "bring down 4", 24, NEW, anchor="start"), text(420, 320, "24", 30, INK, anchor="start"), TOM(), bg=BLUE),
        svg(longdiv(200, 170, 3), text(420, 300, "24 ÷ 12 = 2", 24, P, anchor="start"), text(420, 340, "24 − 24 = 0", 24, INK, anchor="start"), TOM(), bg=BLUE),
        svg(card(80, 120, 400, 80, "864 ÷ 12 = 72", 38, c=INK), card(80, 230, 400, 80, "72 × 12 = 864", 38, c=INK), check(255, 380), TOM(), bg=BLUE),
        svg("".join(card(40 + (i % 2) * 250, 100 + (i // 2) * 100, 230, 80, "%d. %s" % (i + 1, t), 30, "#ffffff", INK) for i, t in enumerate(("divide", "multiply", "subtract", "bring down"))),
            text(280, 330, "repeat", 32, P), TOM(), bg=BLUE),
    ],
    comprehension=[
        Q("How many boxes did the harbor have?", "864", "846", "720", 1, LOOK(1), "The harbor had 864 boxes."),
        Q("What did Tom look at first?", "the digits 86", "the digit 4", "the whole 864", 2, LOOK(2), "He looked at the first two digits, 86."),
        Q("What is 86 minus 84?", "2", "4", "8", 3, LOOK(3), "86 minus 84 is 2."),
        Q("What number did Tom make after bringing down the 4?", "24", "42", "84", 4, LOOK(4), "He brought down the 4 to make 24."),
        Q("How many boxes went on each boat?", "72", "70", "62", 6, LOOK(6), "Each boat got 72 boxes."),
    ],
    grammar=[
        Q("He ___ down the 4.", "brought", "bringed", "brung", 4, LOOK(4), "Bring becomes brought in the past.",
          T("Some action words change in the past. <b>Bring</b> becomes <b>brought</b>.", "<b>bring</b> 的过去式是 <b>brought</b>。")),
        Q("12 ___ not go into 8.", "does", "do", "done", 2, LOOK(2), "Does goes with one thing.",
          T("Use <b>does</b> with one thing, like 12 <b>does</b> not go into 8.", "单数主语用 <b>does</b>，比如 12 <b>does</b> not go into 8。")),
        Q("No boxes ___ left over.", "were", "was", "is", 5, LOOK(5), "Were goes with boxes in the past.",
          T("Use <b>were</b> for more than one thing in the past.", "过去时复数用 <b>were</b>。")),
    ],
    vocabulary=[
        Q("‘Equally’ means ___.", "the same amount for each", "as many as each one wants", "only on one boat", 1, LOOK(1), "864 boxes onto 12 boats equally."),
        Q("‘Bring down’ means ___.", "move the next digit down", "take away the last digit", "write the answer on top", 4, LOOK(4), "He brought down the 4 to make 24."),
        Q("‘Left over’ means ___.", "still there at the end", "put on the left side", "loaded onto a boat", 5, LOOK(5), "No boxes were left over."),
    ],
)


# ================================================================ 9  Unit 5: Decimal Money Problems
def tag(x, y, t, item):
    return card(x, y, 150, 60, t, 26, "#fffbe6", INK) + text(x + 75, y + 90, item, 22, P)


def notebook(x, y):
    return rect(x, y, 60, 76, "#4a90d9", "#2f5f8f", 3, 4) + line(x + 10, y, x + 10, y + 76, "#ffffff", 3)


def pen(x, y, c="#e64a4a"):
    return rect(x, y, 90, 14, c, INK, 2, 6) + poly([(x + 90, y), (x + 106, y + 7), (x + 90, y + 14)], "#f6d28a", INK, 2)


def column(x, y, a, b, ans, op="+"):
    d = 34
    out = ""
    for i, ch in enumerate(a):
        out += text(x + i * d, y, ch, 40, INK)
    for i, ch in enumerate(b):
        out += text(x + (len(a) - len(b) + i) * d, y + 50, ch, 40, INK)
    out += text(x - 40, y + 50, op, 40, INK) + line(x - 50, y + 66, x + len(a) * d, y + 66, INK, 4)
    for i, ch in enumerate(ans):
        out += text(x + (len(a) - len(ans) + i) * d, y + 110, ch, 40, P)
    return out


LEO = lambda x=650: kid(x, 450, "#6a7ad0")

BOOKS["decimal-money-problems"] = dict(
    title="Decimal Money Problems", subtitle="Adding, Subtracting, and Multiplying Prices", game="crazy-harbor", after="operations-with-multi-digit-decimals",
    focus=["decimal points", "line up", "change", "estimate", "cost", "cents"],
    pages=[
        "Leo went to buy school supplies. A notebook cost $2.75, and a pen cost $1.40.",
        "To add, he lined up the decimal points. 2.75 plus 1.40 is 4.15, so he needed $4.15.",
        "He paid with a $5 bill. 5.00 minus 4.15 is 0.85. His change was 85 cents.",
        "Then Leo saw some markers. Each marker cost $1.25, and he wanted 3 of them.",
        "3 times 1.25 is 3.75. The 3 markers cost $3.75 in all.",
        "Does that make sense? Each marker costs a bit more than 1 dollar, so 3 markers should cost a bit more than 3 dollars. 3.75 fits.",
        "Line up the decimal points to add and subtract. Then estimate to check your answer.",
    ],
    art=[
        svg(column(140, 150, "2.75", "1.40", "4.15"), text(330, 160, "$4.15", 30, P, anchor="start"), LEO(), bg=GREEN),
        svg(notebook(100, 120), pen(260, 150), tag(60, 230, "$2.75", "notebook"), tag(240, 230, "$1.40", "pen"), LEO(), bg=GREEN),
        svg(rect(182, 110, 24, 160, "#fff1d6", NEW, 3, 8), column(160, 150, "2.75", "1.40", "4.15"), text(207, 300, "lined up", 22, NEW), LEO(), bg=GREEN),
        svg(column(160, 150, "5.00", "4.15", "0.85", "−"), text(360, 160, "change", 24, P, anchor="start"), text(360, 200, "85 cents", 26, INK, anchor="start"), LEO(), bg=GREEN),
        svg(pen(80, 140, "#3aa06a"), pen(80, 180, "#9a6ad0"), pen(80, 220, "#f39c34"), tag(260, 150, "$1.25", "each marker"), text(140, 290, "3 markers", 24, P), LEO(), bg=GREEN),
        svg(card(80, 140, 400, 80, "3 × 1.25 = 3.75", 38, c=INK), text(280, 280, "$3.75 for 3 markers", 26, P), LEO(), bg=GREEN),
        svg(card(60, 120, 200, 70, "1.25 ≈ 1", 30, c=INK), card(300, 120, 200, 70, "3 × 1 = 3", 30, c=INK), text(280, 260, "3.75 is a bit more than 3", 26, P), check(255, 330), LEO(), bg=GREEN),
        svg(column(140, 150, "2.75", "1.40", "4.15"), text(360, 160, "line up", 26, P, anchor="start"), text(360, 200, "then estimate", 26, P, anchor="start"), LEO(), bg=GREEN),
    ],
    comprehension=[
        Q("How much did the notebook cost?", "$2.75", "$1.40", "$4.15", 1, LOOK(1), "A notebook cost $2.75."),
        Q("What did Leo line up?", "the decimal points", "the dollar signs", "the first digits", 2, LOOK(2), "He lined up the decimal points."),
        Q("How much change did Leo get?", "85 cents", "15 cents", "75 cents", 3, LOOK(3), "His change was 85 cents."),
        Q("How much did 3 markers cost?", "$3.75", "$3.25", "$4.25", 5, LOOK(5), "The 3 markers cost $3.75 in all."),
        Q("Why does 3.75 make sense?", "it is a bit more than 3", "it is less than 1", "it is exactly 4", 6, LOOK(6), "3 markers should cost a bit more than 3 dollars."),
    ],
    grammar=[
        Q("He ___ with a $5 bill.", "paid", "payed", "pays ago", 3, LOOK(3), "Pay becomes paid in the past.",
          T("Some action words change in the past. <b>Pay</b> becomes <b>paid</b>.", "<b>pay</b> 的过去式是 <b>paid</b>。")),
        Q("Leo ___ to buy school supplies.", "went", "goed", "gone", 1, LOOK(1), "Go becomes went in the past.",
          T("<b>Go</b> becomes <b>went</b> in the past.", "<b>go</b> 的过去式是 <b>went</b>。")),
        Q("Which word means more than one supply?", "supplies", "supplys", "supplyes", 1, LOOK(1), "Supply changes y to i and adds es.",
          T("For words ending in a consonant and <b>y</b>, change <b>y</b> to <b>i</b> and add <b>es</b>, like <b>supply</b> and <b>supplies</b>.",
            "辅音加 <b>y</b> 结尾的名词，复数把 <b>y</b> 变 <b>i</b> 加 <b>es</b>：<b>supply</b> → <b>supplies</b>。")),
    ],
    vocabulary=[
        Q("‘Change’ in a shop means ___.", "money you get back", "a new kind of pen", "the price of a notebook", 3, LOOK(3), "His change was 85 cents."),
        Q("‘Decimal point’ means ___.", "the dot in a number", "the top of a pen", "the end of a sentence", 2, LOOK(2), "He lined up the decimal points."),
        Q("‘Supplies’ means ___.", "things you need to use", "games you play at recess", "people who help in class", 1, LOOK(1), "Leo went to buy school supplies."),
    ],
)


# ================================================================ data (Unit 8)
def dotplot(x, y, vals, lo=0, hi=3, u=80, c=OLD):
    out = line(x - 20, y, x + (hi - lo) * u + 20, y, INK, 4)
    for v in range(lo, hi + 1):
        out += line(x + (v - lo) * u, y, x + (v - lo) * u, y + 10, INK, 3) + text(x + (v - lo) * u, y + 38, str(v), 22, INK)
    seen = {}
    for v in vals:
        k = seen.get(v, 0)
        out += circle(x + (v - lo) * u, y - 18 - k * 30, 12, c, "#2f5f8f", 2)
        seen[v] = k + 1
    return out


def bubble(x, y, w, t, size=22, c=INK):
    return rect(x, y, w, 56, "#ffffff", "#b8b0c8", 3, 18) + text(x + w / 2, y + 36, t, size, c)


PARK = lambda x=650: adult(x, 440, "#4f8a8b", "#2c2933", long_hair=True)
AVA = lambda x=560: kid(x, 450, "#e8823a", long_hair=True, s=0.85)

BOOKS["is-it-a-statistical-question"] = dict(
    title="Is It a Statistical Question?", subtitle="Questions with Answers That Vary", game="animal-games", after="mean-median-and-data-spread",
    focus=["statistical question", "data", "vary", "answers", "different", "only one"],
    pages=[
        "Ms. Park's class was learning about data. She asked, which questions are statistical questions?",
        "How old is Ava? Ava is 11. There is only one answer, so it is not a statistical question.",
        "How old are the students in our class? The answers were 11, 11, 12, 11, and 12. The answers vary.",
        "A statistical question expects answers that vary. So the question about the class is a statistical question.",
        "How many pets do students in our class have? Six kids said 0, 1, 2, 1, 3, and 0. That is a statistical question too.",
        "How many legs does a dog have? Every dog has 4, so the answer does not vary. It is not a statistical question.",
        "To check, ask yourself, will people give different answers? If yes, it is a statistical question.",
    ],
    art=[
        svg(bubble(40, 110, 300, "how many pets?", 24), dotplot(80, 360, [0, 1, 2, 1, 3, 0]), text(420, 160, "answers vary", 24, P, anchor="start"), PARK(), bg=LILAC),
        svg(card(60, 140, 420, 80, "statistical questions?", 32, c=INK), PARK(), bg=LILAC),
        svg(bubble(40, 120, 300, "How old is Ava?", 24), card(80, 230, 140, 70, "11", 36, c=INK), text(150, 340, "only one answer", 24, RED), AVA(470), PARK(), bg=LILAC),
        svg(bubble(30, 100, 420, "How old are the students?", 24), "".join(card(40 + i * 88, 200, 76, 60, str(a), 28, "#ffffff", INK) for i, a in enumerate((11, 11, 12, 11, 12))),
            text(240, 320, "the answers vary", 26, P), PARK(), bg=LILAC),
        svg(card(40, 120, 220, 80, "", 10), text(150, 152, "one answer", 22, RED), text(150, 186, "not statistical", 22, INK),
            card(290, 120, 220, 80, "", 10), text(400, 152, "answers vary", 22, "#2e9a4a"), text(400, 186, "statistical", 22, INK), PARK(), bg=LILAC),
        svg(bubble(30, 90, 420, "How many pets do you have?", 22), dotplot(80, 360, [0, 1, 2, 1, 3, 0]), text(200, 430, "6 answers: 0, 1, 2, 1, 3, 0", 22, INK), PARK(), bg=LILAC),
        svg(bubble(30, 110, 420, "How many legs does a dog have?", 22), card(170, 220, 140, 70, "4", 40, c=INK), text(240, 340, "always 4, does not vary", 24, RED), PARK(), bg=LILAC),
        svg(card(40, 130, 470, 80, "different answers? → statistical", 26, c=INK), PARK(), bg=LILAC),
    ],
    comprehension=[
        Q("What was Ms. Park's class learning about?", "data", "maps", "plants", 1, LOOK(1), "Ms. Park's class was learning about data."),
        Q("How old is Ava?", "11", "12", "10", 2, LOOK(2), "Ava is 11."),
        Q("Why is How old is Ava not statistical?", "there is only one answer", "the answers are all different", "Ava did not want to say", 2, LOOK(2),
          "There is only one answer."),
        Q("How many kids answered the pet question?", "six", "four", "five", 5, LOOK(5), "Six kids said 0, 1, 2, 1, 3, and 0."),
        Q("How many legs does a dog have?", "4", "2", "3", 6, LOOK(6), "Every dog has 4."),
    ],
    grammar=[
        Q("Which word is a title before a name?", "Ms.", "class", "data", 1, LOOK(1), "Ms. Park uses Ms. as a title.",
          T("<b>Ms.</b> is a title before a woman's name. It starts with a capital letter and ends with a period.", "<b>Ms.</b> 是女士的称呼，首字母大写，后面加句点。")),
        Q("Every dog ___ 4 legs.", "has", "have", "having", 6, LOOK(6), "Has goes with every dog.",
          T("Use <b>has</b> after <b>every</b> plus a naming word, like <b>every dog has</b>.", "<b>every</b> 加名词作主语时用 <b>has</b>。")),
        Q("How old ___ the students?", "are", "is", "was", 3, LOOK(3), "Are goes with students.",
          T("Use <b>are</b> with more than one, like how old <b>are</b> the students.", "复数主语用 <b>are</b>。")),
    ],
    vocabulary=[
        Q("‘Vary’ means ___.", "are not all the same", "are all exactly alike", "are very hard to find", 3, LOOK(3), "The answers were 11 and 12. The answers vary."),
        Q("‘Data’ means ___.", "facts and numbers we collect", "a kind of pet kept at school", "the name of a teacher", 1, LOOK(1), "The class was learning about data."),
        Q("‘Statistical question’ means ___.", "a question with answers that vary", "a question with just one answer", "a question about a dog's legs", 4, LOOK(4),
          "A statistical question expects answers that vary."),
    ],
)


# ================================================================ 11  Unit 8: Finding the Mean by Evening Out
BU = 30


def towers(hs, x=80, y=380, gap=100, cols=(OLD, "#e65a7a", "#3aa06a", "#9a6ad0"), moved=None, labels=True):
    """hs heights; moved = list of (tower, n) blocks shown in orange on top as moved in"""
    out = line(x - 20, y, x + gap * len(hs), y, INK, 4)
    for i, h in enumerate(hs):
        m = dict(moved or []).get(i, 0)
        for k in range(h):
            f = "#f3a85a" if k >= h - m else cols[i]
            out += rect(x + i * gap, y - (k + 1) * BU, 50, BU, f, INK, 2, 3)
        if labels:
            out += text(x + i * gap + 25, y + 34, str(h), 26, INK)
    return out


FRIENDS4 = lambda: "".join(kid(560 + (i % 2) * 70, 300 + (i // 2) * 150, c, s=0.65, long_hair=i % 2 == 1) for i, c in enumerate((OLD, "#e65a7a", "#3aa06a", "#9a6ad0")))

BOOKS["finding-the-mean-by-evening-out"] = dict(
    title="Finding the Mean by Evening Out", subtitle="A Fair Share for Every Tower", game="animal-games", after="is-it-a-statistical-question",
    focus=["mean", "fair share", "towers", "even", "add", "divide"],
    pages=[
        "Four friends built towers of blocks. The towers had 4, 6, 8, and 2 blocks.",
        "They wanted to make the towers even, all the same height. So they moved blocks from tall towers to short ones.",
        "The tower of 8 gave 3 blocks to the tower of 2. Now the towers had 4, 6, 5, and 5 blocks.",
        "The tower of 6 gave 1 block to the tower of 4. Now every tower had 5 blocks.",
        "5 is the mean. It is the fair share for each tower.",
        "There is a faster way. 4 plus 6 plus 8 plus 2 is 20, and 20 divided by 4 towers is 5.",
        "The mean evens things out. Add all the numbers, then divide by how many numbers there are.",
    ],
    art=[
        svg(towers([5, 5, 5, 5]), text(230, 120, "mean = 5", 32, P), FRIENDS4(), bg=CREAM),
        svg(towers([4, 6, 8, 2]), FRIENDS4(), bg=CREAM),
        svg(towers([4, 6, 8, 2]), arrow(300, 120, 380, 120, NEW), text(240, 90, "tall to short", 24, NEW), FRIENDS4(), bg=CREAM),
        svg(towers([4, 6, 5, 5], moved=[(3, 3)]), arrow(305, 190, 375, 190, NEW), text(340, 170, "3", 26, NEW), FRIENDS4(), bg=CREAM),
        svg(towers([5, 5, 5, 5], moved=[(0, 1), (3, 3)]), arrow(175, 190, 105, 190, NEW), text(140, 170, "1", 26, NEW), FRIENDS4(), bg=CREAM),
        svg(towers([5, 5, 5, 5]), line(60, 380 - 5 * BU, 470, 380 - 5 * BU, RED, 4), text(230, 150, "mean = 5", 32, P), FRIENDS4(), bg=CREAM),
        svg(card(40, 110, 470, 70, "4 + 6 + 8 + 2 = 20", 34, c=INK), card(40, 210, 470, 70, "20 ÷ 4 = 5", 34, c=INK), FRIENDS4(), bg=CREAM),
        svg(towers([4, 6, 8, 2], y=260, labels=False), arrow(500, 280, 500, 350, P), towers([5, 5, 5, 5], y=450, labels=False), text(470, 230, "add,", 24, P, anchor="start"),
            text(470, 260, "then divide", 24, P, anchor="start"), bg=CREAM),
    ],
    comprehension=[
        Q("How many blocks did the tallest tower have?", "8", "6", "4", 1, LOOK(1), "The towers had 4, 6, 8, and 2 blocks."),
        Q("What did the friends want?", "towers all the same height", "the tallest tower in town", "more blocks from the store", 2, LOOK(2),
          "They wanted to make the towers even, all the same height."),
        Q("How many blocks did the tower of 8 give away?", "3", "2", "5", 3, LOOK(3), "The tower of 8 gave 3 blocks."),
        Q("What is the mean of 4, 6, 8, and 2?", "5", "4", "20", 5, LOOK(5), "5 is the mean."),
        Q("What is 20 divided by 4?", "5", "4", "6", 6, LOOK(6), "20 divided by 4 towers is 5."),
    ],
    grammar=[
        Q("Four friends ___ towers of blocks.", "built", "builded", "builds ago", 1, LOOK(1), "Build becomes built in the past.",
          T("Some action words change in the past. <b>Build</b> becomes <b>built</b>.", "<b>build</b> 的过去式是 <b>built</b>。")),
        Q("The tower of 8 ___ 3 blocks away.", "gave", "gived", "given", 3, LOOK(3), "Give becomes gave in the past.",
          T("<b>Give</b> becomes <b>gave</b> in the past.", "<b>give</b> 的过去式是 <b>gave</b>。")),
        Q("Which word is the opposite of tall?", "short", "even", "fair", 2, LOOK(2), "Short is the opposite of tall.",
          T("<b>Opposites</b> mean very different things, like <b>tall</b> and <b>short</b>.", "<b>反义词</b>意思相反，比如 <b>tall</b> 和 <b>short</b>。")),
    ],
    vocabulary=[
        Q("‘Mean’ in math means ___.", "the fair share for each", "the tallest tower of all", "the number of towers", 5, LOOK(5), "5 is the mean, the fair share for each tower."),
        Q("‘Even’ means ___.", "all the same height", "taller than the rest", "fallen over", 2, LOOK(2), "Make the towers even, all the same height."),
        Q("‘Fair share’ means ___.", "an equal part for each", "the biggest part of all", "a part for one friend", 5, LOOK(5), "It is the fair share for each tower."),
    ],
)
