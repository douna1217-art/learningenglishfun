"""Kindergarten Math, batch 1: seven books so every unit has at least four (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_k_batch_1.py ; then register."""
import math
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row, ring

TEMPLATE = "counting-to-ten"
GRADE, BAND = "Kindergarten", "Early Reader"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb"


# ---------------------------------------------------------------- art bits
def cupcake(x, y, cherry=False):
    c = ('<path d="M%d,%d l8,26 l24,0 l8,-26z" fill="#f0a35e" stroke="#8a5a2b" stroke-width="2"/>' % (x - 20, y)
         + '<path d="M%d,%d q20,-30 40,0z" fill="#ffd1e3" stroke="#c76a8f" stroke-width="2"/>' % (x - 20, y))
    if cherry:
        c += circle(x, y - 18, 7, "#d9453c", "#8a1f1a", 2)
    return c


def block(x, y, fill="#4a90d9"):
    return rect(x - 18, y - 18, 36, 36, fill, "#3a3a3a", 2.5, 5)


def tri(x, y, s=1.0, fill="#f4b942"):
    return poly([(x, y - 50 * s), (x - 50 * s, y + 38 * s), (x + 50 * s, y + 38 * s)], fill)


def square(x, y, s=1.0, fill="#4a90d9", turn=False):
    d = 44 * s
    if turn:
        return poly([(x, y - d * 1.41), (x + d * 1.41, y), (x, y + d * 1.41), (x - d * 1.41, y)], fill)
    return poly([(x - d, y - d), (x + d, y - d), (x + d, y + d), (x - d, y + d)], fill)


def clay(x, y):
    return circle(x, y, 9, "#e65a7a", "#8a2a40", 2)


def straw_shape(pts, closed=True):
    s = ""
    n = len(pts)
    for i in range(n if closed else n - 1):
        (a, b), (c, d) = pts[i], pts[(i + 1) % n]
        s += line(a, b, c, d, "#36a3c9", 8)
    return s + "".join(clay(a, b) for a, b in pts)


def duck(x, y):
    return ('<ellipse cx="%d" cy="%d" rx="24" ry="15" fill="#ffd23f" stroke="#a07a00" stroke-width="2"/>' % (x, y)
            + circle(x + 18, y - 16, 11, "#ffd23f", "#a07a00", 2) + '<path d="M%d,%d l12,3 l-12,4z" fill="#f08a24"/>' % (x + 27, y - 18)
            + '<circle cx="%d" cy="%d" r="2" fill="#2c2933"/>' % (x + 21, y - 19))


def popped(x, y, fill):
    """a popped balloon: a jagged burst in the balloon's colour, a limp string and POP!"""
    pts = [(x + (26 if i % 2 == 0 else 11) * math.cos(math.pi * i / 6), y + (26 if i % 2 == 0 else 11) * math.sin(math.pi * i / 6)) for i in range(12)]
    return (poly(pts, fill, "#5a4a3a", 2) + line(x, y + 12, x - 6, y + 70, "#7a6a5a", 2)
            + text(x, y - 38, "POP!", 20, "#c0392b"))


def balloon(x, y, fill="#e64a4a", crossed=False):
    b = ('<ellipse cx="%d" cy="%d" rx="20" ry="25" fill="%s" stroke="#5a4a3a" stroke-width="2"/>' % (x, y, fill)
         + line(x, y + 25, x + 4, y + 70, "#7a6a5a", 2))
    if crossed:
        b += line(x - 26, y - 30, x + 26, y + 30, "#2c2933", 6)
    return b


def fish(x, y, fill="#f08a24"):
    return ('<ellipse cx="%d" cy="%d" rx="22" ry="13" fill="%s" stroke="#5a4a3a" stroke-width="2"/>' % (x, y, fill)
            + poly([(x - 20, y), (x - 36, y - 12), (x - 36, y + 12)], fill, "#5a4a3a", 2) + '<circle cx="%d" cy="%d" r="2.5" fill="#2c2933"/>' % (x + 11, y - 3))


def tank(x, y, w, h):
    return rect(x, y, w, h, "#bfe3f5", "#6a9ab5", 4, 10)


def cracker(x, y, eaten=False):
    if eaten:
        return '<path d="M%d,%d l30,0 l0,30 l-14,0 q4,-10 -6,-14 q-6,-4 -10,-6z" fill="#e9c27a" stroke="#a07a3a" stroke-width="2"/>' % (x - 15, y - 15)
    return rect(x - 15, y - 15, 30, 30, "#e9c27a", "#a07a3a", 2, 4) + circle(x, y, 2, "#a07a3a", "#a07a3a", 1)


def berry(x, y):
    return ('<path d="M%d,%d q-14,0 -12,14 q4,14 12,18 q8,-4 12,-18 q2,-14 -12,-14z" fill="#e0373f" stroke="#8a1f1a" stroke-width="2"/>' % (x, y - 14)
            + '<path d="M%d,%d l5,-8 l5,8 l5,-8 l3,8z" fill="#3a8a3a"/>' % (x - 9, y - 12))


def berry_box(x, y, n, cols=5, empty_fill="#ffffff"):
    s = rect(x - 10, y - 10, cols * 56 + 20, 2 * 56 + 20, "#c79a5e", "#7a5a2b", 3, 10)
    for i in range(10):
        cx, cy = x + 28 + (i % cols) * 56, y + 28 + (i // cols) * 56
        s += rect(cx - 25, cy - 25, 50, 50, empty_fill, "#9a7a4a", 2, 8)
        if i < n:
            s += berry(cx, cy + 4)
    return s


def sticker(x, y, fill="#ffcf3f"):
    return poly([(x, y - 16), (x + 5, y - 5), (x + 16, y - 5), (x + 7, y + 3), (x + 10, y + 15), (x, y + 8), (x - 10, y + 15), (x - 7, y + 3), (x - 16, y - 5), (x - 5, y - 5)], fill, "#a07a00", 2)


def cup(x, y):
    return '<path d="M%d,%d l10,70 l60,0 l10,-70z" fill="#9fd3ef" stroke="#4a7a9a" stroke-width="3"/>' % (x - 40, y)


def cherry_mark(x, y):
    return circle(x, y, 7, "#d9453c", "#8a1f1a", 2)


# ---------------------------------------------------------------- 1  Unit 1: counting
P = [(220, 250), (300, 210), (380, 250), (380, 330), (300, 370), (220, 330)]
plate = '<ellipse cx="300" cy="290" rx="150" ry="120" fill="#ffffff" stroke="#b8b0c8" stroke-width="4"/>'
cakes = lambda cher=False, upto=0: plate + "".join(cupcake(x, y, cher and i == 0) + (text(x, y + 46, str(i + 1), 22, "#5b3fc4") if i < upto else "") for i, (x, y) in enumerate(P))
blocks8 = [(150, 300), (230, 340), (300, 290), (380, 350), (450, 300), (210, 420), (330, 430), (480, 420)]
BOOKS["count-each-one-once"] = dict(
    title="Count Each One Once", subtitle="Counting Things in a Circle", game="critter-catch", after="sorting-and-counting",
    focus=["circle", "once", "spilled", "cupcakes", "touched", "six"],
    pages=[
        "Omar put 6 cupcakes in a circle on a big plate. “How many are there?” asked Grandma.",
        "Omar counted around and around the plate. He did not know where he started!",
        "Grandma had an idea. “Put a cherry on the first cupcake you count.”",
        "Omar started at the cherry and touched each cupcake once. One, two, three, four, five, six.",
        "When Omar got back to the cherry, he stopped. There were 6 cupcakes in all.",
        "Next, 8 blocks spilled on the floor. Omar slid each block to the side after he counted it.",
        "Omar learned to count each thing only once. Mark where you start, and keep track as you go.",
    ],
    art=[
        svg(cakes(True), kid(560, 430, "#3aa06a"), adult(630, 420, "#b05ab0", "#d8d8d8", long_hair=True), bg=PINK),
        svg(cakes(), kid(560, 430, "#3aa06a"), adult(630, 420, "#b05ab0", "#d8d8d8", long_hair=True), bg=PINK),
        svg(cakes(), '<path d="M300,140 a150,120 0 1,1 -1,0" fill="none" stroke="#c0392b" stroke-width="4" stroke-dasharray="0"/>',
            text(300, 60, "Where did I start?", 26), kid(560, 430, "#3aa06a"), bg=PINK),
        svg(cakes(True), circle(220, 228, 16, "none", "#c0392b", 4), adult(600, 420, "#b05ab0", "#d8d8d8", long_hair=True), text(330, 60, "Start at the cherry.", 26), bg=PINK),
        svg(cakes(True, 6), kid(560, 430, "#3aa06a"), bg=PINK),
        svg(cakes(True, 6), text(300, 60, "6 cupcakes in all", 30), kid(560, 430, "#3aa06a"), bg=PINK),
        svg("".join(block(x, y, c) for (x, y), c in zip(blocks8[3:], ["#4a90d9", "#f4b942", "#3aa06a", "#e65a7a", "#9a6ad0"]))
            + row(3, 560, 200, 44, lambda x, y: block(x, y, "#4a90d9")), text(600, 150, "counted", 24, "#5b3fc4"), kid(120, 440, "#3aa06a"), bg=CREAM),
        svg(cakes(True, 6), row(8, 150, 470, 56, lambda x, y: block(x, y, "#4a90d9")), text(350, 60, "Count each one once.", 28), bg=PINK, ground=CREAM),
    ],
    comprehension=[
        Q("What did Omar put in a circle?", "six cupcakes", "six crayons", "six blocks", 1, LOOK(1), "Omar put 6 cupcakes in a circle on a big plate."),
        Q("Why did Omar get mixed up?", "He did not know where he started", "He did not like the cupcakes", "He did not have a big plate",
          2, LOOK(2), "Omar counted around and around. He did not know where he started."),
        Q("What did Grandma tell Omar to put on the first cupcake?", "a cherry", "a candle", "a flag", 3, LOOK(3), "Grandma said to put a cherry on the first cupcake."),
        Q("How many cupcakes were on the plate in all?", "six", "five", "eight", 5, LOOK(5), "There were 6 cupcakes in all."),
        Q("What is the big idea of this story?", "Count each thing only one time", "Count the biggest things first", "Count only the things in a line",
          7, LAST, "Omar learned to count each thing only once."),
    ],
    grammar=[
        Q("Which word names more than one cupcake?", "cupcakes", "cupcake", "cherry", 1, LOOK(1), "Cupcakes ends with s, so it means more than one.",
          T("Add <b>s</b> to a naming word to show <b>more than one</b>, like <b>cupcake</b> and <b>cupcakes</b>.",
            "在名词后面加 <b>s</b> 表示<b>不止一个</b>，比如 <b>cupcake</b>（一个纸杯蛋糕）和 <b>cupcakes</b>（好几个纸杯蛋糕）。")),
        Q("Omar touched each cupcake. Which word is the action?", "touched", "cupcake", "each", 4, LOOK(4), "Touched tells what Omar did.",
          T("An <b>action word</b> tells what someone does, like <b>touched</b> and <b>counted</b>.",
            "<b>动作词</b>（动词）告诉我们某人做了什么，比如 <b>touched</b>（摸了）和 <b>counted</b>（数了）。")),
        Q("Which word is a number word?", "six", "big", "red", 4, LOOK(4), "Six is a number word. It tells how many.",
          T("A <b>number word</b> tells <b>how many</b>, like <b>six</b> cupcakes.",
            "<b>数字词</b>告诉我们<b>有多少</b>，比如 <b>six</b> cupcakes（六个纸杯蛋糕）。")),
    ],
    vocabulary=[
        Q("‘Circle’ means ___.", "a round shape like a ring", "a long and straight line", "a box with four corners", 1, LOOK(1), "Omar put the cupcakes in a circle, round like a ring."),
        Q("‘Once’ means ___.", "one time only", "two times or more", "never at all", 4, LOOK(4), "Omar touched each cupcake once, one time only."),
        Q("‘Spilled’ means ___.", "fell out and spread all over", "stacked up neatly in a tower", "hidden away inside a box", 6, LOOK(6), "The blocks spilled on the floor, all over the place."),
    ],
)

# ---------------------------------------------------------------- 2  Unit 3: naming shapes
BOOKS["name-that-shape"] = dict(
    title="Name That Shape", subtitle="Big, Small, or Turned Around", game="shape-ninja", after="two-shapes-one-new-shape",
    focus=["corners", "corner", "sides", "round", "tiny", "small", "big"],
    pages=[
        "Lila found a triangle. It had 3 straight sides and 3 corners.",
        "Then Lila found a tiny triangle. “Is a little one still a triangle?” she asked.",
        "Lila counted. The tiny one had 3 sides and 3 corners too. It was still a triangle!",
        "Lila turned a square onto its corner. “Now it looks like a diamond,” said her brother Sam.",
        "Lila counted 4 sides, all the same length, and 4 corners. It was still a square.",
        "Lila found circles of every size, from a button to a big hula hoop. All of them were round.",
        "Lila learned that a shape keeps its name when it is big, small, or turned around.",
    ],
    art=[
        svg(tri(200, 260), square(360, 270, 0.8, turn=True), circle(520, 270, 55, "#3aa06a"), kid(600, 450, "#e65a7a", long_hair=True), bg=LILAC),
        svg(tri(300, 270, 1.8), text(300, 440, "3 sides, 3 corners", 24, "#5b3fc4"),
            kid(560, 440, "#e65a7a", long_hair=True), bg=LILAC),
        svg(tri(220, 250, 1.4), tri(420, 290, 0.45), text(420, 230, "?", 40), kid(580, 440, "#e65a7a", long_hair=True), bg=LILAC),
        svg(tri(220, 250, 1.4), tri(420, 290, 0.45), text(420, 360, "3 sides, 3 corners", 22, "#5b3fc4"), kid(580, 440, "#e65a7a", long_hair=True), bg=LILAC),
        svg(square(300, 250, 1.0, "#4a90d9", turn=True), kid(520, 440, "#e65a7a", long_hair=True), kid(610, 440, "#3a7ac0"), text(300, 70, "a diamond?", 26), bg=LILAC),
        svg(square(300, 250, 1.0, "#4a90d9", turn=True), text(300, 70, "4 sides, 4 corners", 26), text(300, 400, "still a square", 26, "#5b3fc4"), kid(560, 440, "#e65a7a", long_hair=True), bg=LILAC),
        svg(circle(140, 290, 14, "#f4b942"), circle(250, 280, 34, "#3aa06a"), circle(400, 260, 62, "#e65a7a"),
            '<circle cx="580" cy="260" r="95" fill="none" stroke="#9a6ad0" stroke-width="12"/>', text(350, 70, "all round", 28), bg=LILAC),
        svg(tri(130, 260, 1.2), tri(260, 290, 0.5), square(390, 270, 0.7, "#4a90d9", turn=True), square(520, 280, 0.4, "#4a90d9"),
            circle(620, 280, 40, "#3aa06a"), text(350, 70, "Same shape, same name!", 28), bg=LILAC),
    ],
    comprehension=[
        Q("What shape did Lila find first?", "a triangle", "a rectangle", "a hexagon", 1, LOOK(1), "Lila found a triangle with 3 sides and 3 corners."),
        Q("What did Lila wonder about the tiny triangle?", "if a little one is still a triangle", "if it could roll right across the floor", "if it was the color of a leaf",
          2, LOOK(2), "Lila asked, “Is a little one still a triangle?”"),
        Q("What did Sam say the turned square looked like?", "a diamond", "a rectangle", "a star", 4, LOOK(4), "Sam said it looks like a diamond."),
        Q("How did Lila know the turned shape was still a square?", "It had 4 equal sides and 4 corners", "It was the very same color as before", "It was bigger than the triangle",
          5, LOOK(5), "Lila counted 4 sides, all the same length, and 4 corners."),
        Q("What is the big idea of this story?", "A shape keeps its name when it turns", "A shape gets a new name when it turns", "Only big shapes have a real name",
          7, LAST, "A shape keeps its name when it is big, small, or turned around."),
    ],
    grammar=[
        Q("Lila found a tiny triangle. Which word describes the triangle?", "tiny", "found", "Lila", 2, LOOK(2), "Tiny tells what the triangle is like.",
          T("A <b>describing word</b> tells what something is like, like <b>tiny</b> or <b>round</b>.",
            "<b>描述词</b>（形容词）告诉我们东西是什么样的，比如 <b>tiny</b>（很小的）和 <b>round</b>（圆的）。")),
        Q("Which sentence asks a question?", "Is it a triangle?", "It is a triangle.", "Look at the triangle.", 2, LOOK(2), "Is it a triangle? asks something and ends with a question mark.",
          T("A <b>question</b> asks something. It ends with a <b>question mark</b>, like <b>Is it a triangle?</b>",
            "<b>问句</b>是在问问题，句子最后是<b>问号</b>，比如 <b>Is it a triangle?</b>（它是三角形吗？）")),
        Q("Which word is the opposite of big?", "small", "round", "tall", 7, LAST, "Small is the opposite of big.",
          T("<b>Opposites</b> mean very different things, like <b>big</b> and <b>small</b>.",
            "<b>反义词</b>的意思正好相反，比如 <b>big</b>（大）和 <b>small</b>（小）。")),
    ],
    vocabulary=[
        Q("‘Corner’ means ___.", "where two sides meet", "the middle of a shape", "a line that is curved", 1, LOOK(1), "A corner is where two sides of a shape meet."),
        Q("‘Side’ means ___.", "one straight edge of a shape", "the round middle of a ball", "a dot at the very center", 1, LOOK(1), "A triangle has 3 straight sides."),
        Q("‘Round’ means ___.", "curved all the way around", "having three pointy corners", "flat and straight like a stick", 6, LOOK(6), "Circles are round, curved all the way around."),
    ],
)

# ---------------------------------------------------------------- 3  Unit 3: building shapes
T3 = [(200, 170), (120, 320), (280, 320)]
S4 = [(380, 180), (520, 180), (520, 320), (380, 320)]
R4 = [(170, 200), (450, 200), (450, 320), (170, 320)]
BOOKS["build-a-shape"] = dict(
    title="Build a Shape", subtitle="Straws for Sides, Clay for Corners", game="shape-ninja", after="name-that-shape",
    focus=["build", "built", "straight", "curved", "straws", "and"],
    pages=[
        "Mateo had a pile of straws and little balls of clay. “Let’s build shapes,” said Ms. Kim.",
        "Mateo used 3 straws for the sides and 3 clay balls for the corners. He built a triangle!",
        "Next, Mateo used 4 straws, all the same length, and 4 clay balls. He built a square.",
        "Mateo used 2 long straws and 2 short straws. He built a rectangle.",
        "Mateo tried to build a circle with straws, but the straws were straight. A circle is curved.",
        "So Mateo rolled a long rope of clay and bent it into a circle.",
        "Mateo learned that when you know the sides and corners, you can build a shape.",
    ],
    art=[
        svg(straw_shape(T3), straw_shape(S4), kid(600, 450, "#9a6ad0"), bg=BLUE),
        svg(row(6, 140, 250, 50, lambda x, y: line(x, y - 60, x, y + 60, "#36a3c9", 8)), row(5, 170, 360, 40, lambda x, y: clay(x, y)),
            kid(500, 440, "#9a6ad0"), adult(600, 430, "#d9453c", "#2c2933", long_hair=True), bg=BLUE),
        svg(straw_shape([(300, 150), (190, 330), (410, 330)]), text(300, 400, "3 sides, 3 corners", 26, "#5b3fc4"), kid(580, 440, "#9a6ad0"), bg=BLUE),
        svg(straw_shape([(220, 150), (400, 150), (400, 330), (220, 330)]), text(310, 400, "4 sides, 4 corners", 26, "#5b3fc4"), kid(580, 440, "#9a6ad0"), bg=BLUE),
        svg(straw_shape(R4), text(310, 380, "2 long, 2 short", 26, "#5b3fc4"), kid(580, 440, "#9a6ad0"), bg=BLUE),
        svg(line(160, 240, 300, 240, "#36a3c9", 8), line(330, 200, 470, 260, "#36a3c9", 8), clay(300, 240), clay(330, 200),
            text(320, 90, "Straws do not bend.", 26), kid(580, 440, "#9a6ad0"), bg=BLUE),
        svg('<circle cx="300" cy="250" r="100" fill="none" stroke="#e65a7a" stroke-width="16"/>', text(300, 410, "a clay circle", 26, "#5b3fc4"), kid(580, 440, "#9a6ad0"), bg=BLUE),
        svg(straw_shape([(110, 200), (60, 320), (160, 320)]), straw_shape([(220, 210), (320, 210), (320, 310), (220, 310)]),
            straw_shape([(380, 220), (560, 220), (560, 300), (380, 300)]), '<circle cx="630" cy="260" r="45" fill="none" stroke="#e65a7a" stroke-width="12"/>',
            text(350, 80, "Sides and corners build shapes!", 26), bg=BLUE),
    ],
    comprehension=[
        Q("What did Mateo use for the sides?", "straws", "crayons", "spoons", 2, LOOK(2), "Mateo used 3 straws for the sides and 3 clay balls for the corners."),
        Q("How many straws did Mateo use for the triangle?", "three", "four", "seven", 2, LOOK(2), "Mateo used 3 straws to build a triangle."),
        Q("What shape did 2 long straws and 2 short straws make?", "a rectangle", "a big triangle", "a circle", 4, LOOK(4), "2 long straws and 2 short straws made a rectangle."),
        Q("Why could Mateo not build a circle with straws?", "Straws are straight but a circle is curved", "He did not have enough clay balls for corners", "Ms. Kim said circles were too hard",
          5, LOOK(5), "The straws were straight, and a circle is curved."),
        Q("What is the big idea of this story?", "Knowing sides and corners helps you build", "Every shape needs exactly four long straws", "Clay can only make shapes that roll",
          7, LAST, "When you know the sides and corners, you can build a shape."),
    ],
    grammar=[
        Q("Which word should start with a capital letter?", "Mateo", "straw", "clay", 1, LOOK(1), "Mateo is a name, so it starts with a capital M.",
          T("A person’s <b>name</b> always starts with a <b>capital letter</b>, like <b>Mateo</b>.",
            "人的<b>名字</b>总是用<b>大写字母</b>开头，比如 <b>Mateo</b>。")),
        Q("Which word means more than one straw?", "straws", "straw", "strap", 2, LOOK(2), "Straws ends with s, so it means more than one.",
          T("Add <b>s</b> to show <b>more than one</b>, like <b>straw</b> and <b>straws</b>.",
            "加上 <b>s</b> 表示<b>不止一个</b>，比如 <b>straw</b>（一根吸管）和 <b>straws</b>（好几根吸管）。")),
        Q("2 long straws and 2 short straws. Which word joins the two parts?", "and", "two", "the", 4, LOOK(4), "And joins long straws and short straws.",
          T("The word <b>and</b> joins two things together, like <b>long and short</b>.",
            "<b>and</b>（和）可以把两样东西连在一起，比如 <b>long and short</b>（长的和短的）。")),
    ],
    vocabulary=[
        Q("‘Build’ means ___.", "put parts together to make something", "break something into tiny little bits", "look at something for a long time",
          1, LOOK(1), "Mateo put straws and clay together to build shapes."),
        Q("‘Straight’ means ___.", "not bent or curved at all", "bent around like a circle", "soft and squishy like clay", 5, LOOK(5), "The straws were straight, not bent at all."),
        Q("‘Curved’ means ___.", "bent smoothly like part of a circle", "flat and straight like a long ruler", "pointy like the corner of a big box", 5, LOOK(5), "A circle is curved all the way around."),
    ],
)

# ---------------------------------------------------------------- 4  Unit 4: draw it
pond = '<ellipse cx="360" cy="300" rx="235" ry="90" fill="#8fd0ef" stroke="#4a8ab5" stroke-width="4"/>'
# the ducks swim to the right: 4 ducks ahead, the 2 new ducks joined at the back (left), in a solid outline labelled "2 more"
ducks6 = (duck(185, 305) + duck(247, 305) + rect(150, 265, 150, 70, "none", "#5b3fc4", 4, 16) + text(225, 190, "2 more", 28, "#5b3fc4")
          + row(4, 355, 305, 62, duck))
paper = rect(90, 120, 420, 260, "#ffffff", "#b8b0c8", 3, 12)
dot = lambda x, y: circle(x, y, 20, "#ffd23f", "#a07a00", 3)
X6 = [140, 195, 250, 305, 405, 460]  # 4 circles, a gap with a divider, then the 2 new ones
def dots6(y, top, bottom):
    return "".join(dot(x, y) for x in X6) + '<path d="M355,%d L355,%d" stroke="#5b3fc4" stroke-width="5" stroke-linecap="round"/>' % (top, bottom)
BOOKS["draw-it-to-solve-it"] = dict(
    title="Draw It to Solve It", subtitle="Pictures Help With Story Problems", game="bunny-run", after="taking-apart",
    focus=["problem", "crossed", "left", "drew", "ducks", "how"],
    pages=[
        "Mr. Lee told a story problem. “4 ducks swim in a pond. 2 more ducks come. How many ducks are there now?”",
        "Nora drew 4 circles for the 4 ducks. Then she drew 2 more circles for the new ducks.",
        "Nora counted all the circles. One, two, three, four, five, six. There were 6 ducks!",
        "Mr. Lee told another story. “7 balloons float up. 3 balloons pop. How many are left?”",
        "Nora drew 7 balloons. Then she crossed out 3 balloons, one at a time.",
        "Nora counted the balloons that were not crossed out. 4 balloons were left.",
        "Nora learned that drawing a picture helps you see a story problem and solve it.",
    ],
    art=[
        svg(pond, ducks6, kid(630, 450, "#f4b942", long_hair=True), bg=GREEN),
        svg(pond, ducks6, adult(640, 440, "#3a7ac0"), text(350, 80, "How many ducks are there now?", 26), bg=GREEN),
        svg(paper, dots6(220, 170, 330), text(222, 300, "4", 34, "#5b3fc4"), text(432, 300, "2 more", 28, "#5b3fc4"), kid(600, 450, "#f4b942", long_hair=True), bg=CREAM),
        svg(paper, dots6(220, 170, 300), "".join(text(x, 280, str(i + 1), 24, "#5b3fc4") for i, x in enumerate(X6)),
            text(300, 350, "6 ducks", 30), kid(600, 450, "#f4b942", long_hair=True), bg=CREAM),
        svg(row(7, 120, 220, 64, lambda x, y: (balloon if (x - 120) // 64 < 4 else popped)(x, y, ["#e64a4a", "#4a90d9", "#3aa06a", "#f4b942", "#9a6ad0", "#e65a7a", "#36a3c9"][(x - 120) // 64])),
            text(330, 80, "How many are left?", 26), adult(620, 440, "#3a7ac0"), bg=BLUE),
        svg(paper, row(7, 130, 200, 54, lambda x, y: balloon(x, y, "#e64a4a", (x - 130) // 54 >= 4)), kid(600, 450, "#f4b942", long_hair=True), bg=CREAM),
        svg(paper, row(7, 130, 200, 54, lambda x, y: balloon(x, y, "#e64a4a", (x - 130) // 54 >= 4)), text(300, 340, "4 are left", 30), kid(600, 450, "#f4b942", long_hair=True), bg=CREAM),
        svg(paper, dots6(200, 172, 228), row(7, 140, 290, 52, lambda x, y: balloon(x, y - 10, "#e64a4a", (x - 140) // 52 >= 4)),
            text(300, 80, "Draw it to solve it!", 30), kid(600, 450, "#f4b942", long_hair=True), bg=CREAM),
    ],
    comprehension=[
        Q("How many ducks were in the pond at first?", "four", "two", "six", 1, LOOK(1), "The story said 4 ducks swim in a pond."),
        Q("What did Nora draw for the ducks?", "circles", "squares", "flowers", 2, LOOK(2), "Nora drew circles for the ducks."),
        Q("How many ducks were there after 2 more came?", "six", "five", "seven", 3, LOOK(3), "Nora counted the circles. There were 6 ducks."),
        Q("How did Nora show the balloons that popped?", "She crossed them out", "She colored them red", "She drew them bigger", 5, LOOK(5), "Nora crossed out 3 balloons."),
        Q("What is the big idea of this story?", "A drawing helps you solve a story problem", "Story problems are only about ducks", "You should not draw in math class",
          7, LAST, "Drawing a picture helps you see a story problem and solve it."),
    ],
    grammar=[
        Q("How many ducks are there now? Which word starts this question?", "How", "many", "now", 1, LOOK(1), "How is a question word. It starts the question.",
          T("A <b>question word</b> starts a question, like <b>how</b>, <b>what</b>, and <b>who</b>.",
            "<b>疑问词</b>放在问句开头，比如 <b>how</b>（怎么、多少）、<b>what</b>（什么）和 <b>who</b>（谁）。")),
        Q("Nora drew circles. Which word is the action?", "drew", "Nora", "circles", 2, LOOK(2), "Drew tells what Nora did.",
          T("An <b>action word</b> tells what someone does, like <b>drew</b> and <b>counted</b>.",
            "<b>动作词</b>告诉我们某人做了什么，比如 <b>drew</b>（画了）和 <b>counted</b>（数了）。")),
        Q("Which word means more than one duck?", "ducks", "duck", "dock", 1, LOOK(1), "Ducks ends with s, so it means more than one.",
          T("Add <b>s</b> to show <b>more than one</b>, like <b>duck</b> and <b>ducks</b>.",
            "加上 <b>s</b> 表示<b>不止一个</b>，比如 <b>duck</b>（一只鸭子）和 <b>ducks</b>（好几只鸭子）。")),
    ],
    vocabulary=[
        Q("‘Problem’ means ___.", "a question you work to solve", "a song you sing out loud", "a picture you color in", 1, LOOK(1), "Mr. Lee told a story problem for Nora to solve."),
        Q("‘Cross out’ means ___.", "draw a line through it", "draw a circle around it", "color it in all the way", 5, LOOK(5), "Nora crossed out 3 balloons with a line."),
        Q("‘Left’ means ___.", "still there after some are gone", "gone away and never seen again", "added on to the group at the end", 6, LOOK(6), "4 balloons were left after 3 popped."),
    ],
)

# ---------------------------------------------------------------- 5  Unit 4: number sentences
sentence = lambda s, y=110: text(330, y, s, 54, "#2c2933")
BOOKS["plus-minus-equals"] = dict(
    title="Plus, Minus, Equals", subtitle="Writing a Story as a Number Sentence", game="bunny-run", after="draw-it-to-solve-it",
    focus=["plus", "minus", "equal", "equals", "dad", "ate", "fish"],
    pages=[
        "Kai had 3 fish in his tank. Dad brought home 2 more fish. Kai wrote the story with numbers.",
        "Kai wrote 3 plus 2. The plus sign means to put together, or add.",
        "Then Kai wrote equals 5. The equal sign shows that 3 plus 2 is the same amount as 5.",
        "At snack time, Kai had 5 crackers. He ate 1 cracker.",
        "Kai wrote 5 minus 1. The minus sign means to take away.",
        "Kai finished the number sentence. 5 minus 1 equals 4. He had 4 crackers left.",
        "Kai learned that plus, minus, and equal signs turn a story into a number sentence.",
    ],
    art=[
        svg(sentence("3 + 2 = 5"), tank(150, 180, 360, 180), row(3, 210, 240, 70, fish), row(2, 280, 310, 90, lambda x, y: fish(x, y, "#4a90d9")), kid(600, 450, "#36a3c9"), bg=BLUE),
        svg(tank(90, 170, 330, 180), row(3, 170, 260, 85, fish), kid(470, 450, "#36a3c9"), adult(640, 440, "#7a5a3a"),
            # Dad holds a clear bag with the 2 new fish
            '<path d="M590,236 L600,206 L610,236" fill="none" stroke="#6a9ab5" stroke-width="4"/>',
            '<ellipse cx="575" cy="290" rx="58" ry="55" fill="#d8f0fb" stroke="#6a9ab5" stroke-width="4"/>',
            fish(565, 272, "#4a90d9"), fish(585, 310, "#4a90d9"), text(600, 190, "2 more", 24, "#5b3fc4"), bg=BLUE),
        svg(sentence("3 + 2", 150), text(330, 250, "plus means add", 30, "#5b3fc4"), row(3, 200, 360, 60, fish), text(370, 368, "+", 40, "#2c2933"),
            row(2, 430, 360, 60, lambda x, y: fish(x, y, "#4a90d9")), bg=BLUE),
        svg(sentence("3 + 2 = 5", 150), text(330, 250, "= means the same amount", 28, "#5b3fc4"), row(3, 180, 360, 70, fish), row(2, 390, 360, 70, lambda x, y: fish(x, y, "#4a90d9")), bg=BLUE),
        svg(rect(150, 220, 360, 160, "#ffffff", "#b8b0c8", 3, 70), row(5, 200, 300, 65, cracker), kid(600, 450, "#36a3c9"), bg=CREAM),
        svg(sentence("5 − 1", 150), text(330, 250, "minus means take away", 30, "#5b3fc4"), row(5, 200, 350, 65, lambda x, y: cracker(x, y) + (line(x - 24, y - 24, x + 24, y + 24, "#2c2933", 6) if x == 460 else "")), bg=CREAM),
        svg(sentence("5 − 1 = 4", 150), row(4, 210, 330, 70, cracker), text(330, 420, "4 crackers left", 28, "#5b3fc4"), kid(600, 450, "#36a3c9"), bg=CREAM),
        svg(text(220, 160, "+", 120, "#3aa06a"), text(350, 160, "−", 120, "#e64a4a"), text(480, 160, "=", 120, "#4a90d9"),
            text(350, 300, "3 + 2 = 5", 46, "#2c2933"), text(350, 380, "5 − 1 = 4", 46, "#2c2933"), bg=LILAC),
    ],
    comprehension=[
        Q("How many fish did Kai have at first?", "three", "two", "seven", 1, LOOK(1), "Kai had 3 fish in his tank."),
        Q("What does the plus sign mean?", "put together", "take some away", "stop right here", 2, LOOK(2), "The plus sign means to put together, or add."),
        Q("What does the equal sign mean?", "is the same as", "is bigger than", "is less than", 3, LOOK(3), "The equal sign shows that 3 plus 2 is the same amount as 5."),
        Q("Which number sentence tells the cracker story?", "5 minus 1 equals 4", "5 plus 1 equals 6", "4 minus 1 equals 3", 6, LOOK(6), "Kai had 5 crackers and ate 1, so 5 minus 1 equals 4."),
        Q("What is the big idea of this story?", "Math signs can tell a story with numbers", "Math signs are only ever used for crackers", "A story can never be written in math",
          7, LAST, "Plus, minus, and equal signs turn a story into a number sentence."),
    ],
    grammar=[
        Q("Dad brought home 2 more fish. Which word names a person?", "Dad", "fish", "home", 1, LOOK(1), "Dad is a person.",
          T("A <b>naming word</b> can name a person, like <b>Dad</b>, <b>Kai</b>, or <b>teacher</b>.",
            "<b>名词</b>可以是人的名字或称呼，比如 <b>Dad</b>（爸爸）、<b>Kai</b> 和 <b>teacher</b>（老师）。")),
        Q("Kai ate 1 cracker. Which word is the action?", "ate", "Kai", "one", 4, LOOK(4), "Ate tells what Kai did.",
          T("An <b>action word</b> tells what someone does, like <b>ate</b> and <b>wrote</b>.",
            "<b>动作词</b>告诉我们某人做了什么，比如 <b>ate</b>（吃了）和 <b>wrote</b>（写了）。")),
        Q("Kai had 3 ___ in his tank.", "fish", "fishs", "fished", 1, LOOK(1), "Fish stays the same for one or many, so 3 fish.",
          T("Some words stay the same for <b>more than one</b>, like one <b>fish</b> and three <b>fish</b>.",
            "有些词表示<b>不止一个</b>时不变，比如 one <b>fish</b>（一条鱼）和 three <b>fish</b>（三条鱼）。")),
    ],
    vocabulary=[
        Q("‘Plus’ means ___.", "add or put together", "take some away from it", "stay the same", 2, LOOK(2), "Plus means to put together, or add."),
        Q("‘Minus’ means ___.", "take some away", "add some more on", "stay the same", 5, LOOK(5), "Minus means to take away."),
        Q("‘Equal’ means ___.", "the same amount", "a bigger amount", "a smaller amount", 3, LOOK(3), "The equal sign shows that 3 plus 2 is the same amount as 5."),
    ],
)

# ---------------------------------------------------------------- 6  Unit 5: how many more to make ten
BOOKS["how-many-more-to-make-ten"] = dict(
    title="How Many More to Make Ten", subtitle="Finding the Missing Part", game="number-arcade", after="making-ten",
    focus=["spots", "empty", "full", "added"],
    pages=[
        "Rosa had a box with 10 spots for strawberries. She put in 7 strawberries.",
        "“How many more do I need to fill the box?” Rosa wondered.",
        "Rosa looked at the empty spots and counted them. One, two, three. She needed 3 more.",
        "Rosa added 3 strawberries. 7 and 3 make 10. The box was full!",
        "Rosa started another box. She put in 4 strawberries. This time, 6 spots were empty.",
        "Rosa added 6 strawberries. 4 and 6 make 10.",
        "Rosa learned that counting the empty spots tells how many more you need to make ten.",
    ],
    art=[
        svg(berry_box(170, 170, 10), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(170, 170, 7), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(170, 170, 7), text(330, 110, "How many more?", 30), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(170, 170, 7), text(310, 263, "1", 26, "#5b3fc4"), text(366, 263, "2", 26, "#5b3fc4"), text(422, 263, "3", 26, "#5b3fc4"),
            text(330, 110, "3 more", 30), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(170, 170, 10), text(330, 110, "7 and 3 make 10", 30), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(170, 170, 4), text(330, 110, "6 spots are empty", 30), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(170, 170, 10), text(330, 110, "4 and 6 make 10", 30), kid(600, 450, "#e0373f", long_hair=True), bg=GREEN),
        svg(berry_box(60, 170, 7), berry_box(380, 170, 4), text(350, 110, "Count the empty spots!", 30), bg=GREEN),
    ],
    comprehension=[
        Q("How many spots did the box have?", "ten", "seven", "three", 1, LOOK(1), "The box had 10 spots for strawberries."),
        Q("How many strawberries did Rosa put in first?", "seven", "three", "four", 1, LOOK(1), "Rosa put in 7 strawberries."),
        Q("How many more did Rosa need to fill the first box?", "three", "seven", "four", 3, LOOK(3), "Rosa counted 3 empty spots, so she needed 3 more."),
        Q("How many spots were empty in the second box?", "six", "four", "ten", 5, LOOK(5), "Rosa put in 4 strawberries, so 6 spots were empty."),
        Q("What is the big idea of this story?", "Count the empty spots to see how many more", "A box can never be filled to the top", "Strawberries always come in groups of seven",
          7, LAST, "Counting the empty spots tells how many more you need to make ten."),
    ],
    grammar=[
        Q("Rosa added 3 strawberries. Which word is the action?", "added", "Rosa", "three", 4, LOOK(4), "Added tells what Rosa did.",
          T("An <b>action word</b> tells what someone does, like <b>added</b> and <b>filled</b>.",
            "<b>动作词</b>告诉我们某人做了什么，比如 <b>added</b>（加了）和 <b>filled</b>（装满了）。")),
        Q("Which sentence asks a question?", "How many more do I need?", "The box was full.", "Rosa had a big box.", 2, LOOK(2), "How many more do I need? asks something.",
          T("A <b>question</b> asks something and ends with a <b>question mark</b>, like <b>How many more do I need?</b>",
            "<b>问句</b>是在问问题，最后是<b>问号</b>，比如 <b>How many more do I need?</b>（我还需要几个？）")),
        Q("Which word is the opposite of full?", "empty", "round", "sweet", 4, LOOK(4), "Empty is the opposite of full.",
          T("<b>Opposites</b> mean very different things, like <b>full</b> and <b>empty</b>.",
            "<b>反义词</b>的意思正好相反，比如 <b>full</b>（满的）和 <b>empty</b>（空的）。")),
    ],
    vocabulary=[
        Q("‘Empty’ means ___.", "having nothing inside", "having a lot inside", "having a lid on top", 3, LOOK(3), "An empty spot has no strawberry in it."),
        Q("‘Full’ means ___.", "with no room for more", "with lots of room left", "with a hole in the side", 4, LOOK(4), "The box was full, with no room for more."),
        Q("‘Spot’ means ___.", "a place where something goes", "a sound that something makes", "a color that something has", 1, LOOK(1), "Each strawberry goes in its own spot."),
    ],
)

# ---------------------------------------------------------------- 7  Unit 6: count out a number
pile = "".join(sticker(x, y, c) for (x, y), c in zip(
    [(140, 330), (175, 345), (210, 330), (160, 365), (195, 370), (230, 360), (120, 360), (250, 340), (180, 310), (215, 300), (145, 300), (265, 370),
     (105, 330), (130, 390), (170, 395), (210, 395), (245, 395), (280, 345)], ["#ffcf3f", "#e65a7a", "#36a3c9", "#3aa06a", "#9a6ad0", "#f08a24"] * 3))
BOOKS["count-out-just-enough"] = dict(
    title="Count Out Just Enough", subtitle="Getting the Right Number Up to 20", game="block-town", after="counting-to-twenty",
    focus=["pile", "enough", "exactly", "twelve", "please", "balloons"],
    pages=[
        "Eli helped Ms. Ruiz get ready for a party. “Please bring me 12 stickers,” she said.",
        "Eli had a big pile of stickers. He did not need all of them.",
        "Eli counted stickers into a cup, one at a time. One, two, three, all the way to twelve.",
        "When Eli said twelve, he stopped. He did not take one more.",
        "Next, Ms. Ruiz asked for 15 balloons. Eli counted 10 balloons, then 5 more. 10 and 5 make 15.",
        "Ms. Ruiz counted the balloons again to check. There were exactly 15!",
        "Eli learned to stop counting when he gets to the number he needs. Then he has just enough.",
    ],
    art=[
        svg(pile, cup(430, 290), row(5, 380, 200, 40, lambda x, y: balloon(x, y - 60, "#e64a4a")), kid(600, 450, "#3a7ac0"), bg=PINK),
        svg(pile, kid(470, 450, "#3a7ac0"), adult(600, 440, "#f08a24", "#5b3a1e", long_hair=True), text(330, 110, "12 stickers, please", 30), bg=PINK),
        svg(pile, cup(430, 290), kid(580, 450, "#3a7ac0"), text(330, 110, "Not all of them!", 30), bg=PINK),
        svg(pile, cup(430, 290), sticker(470, 270), sticker(440, 250), text(330, 110, "1, 2, 3 ... 12", 30), kid(600, 450, "#3a7ac0"), bg=PINK),
        svg("".join(sticker(170 + (i % 4) * 44, 200 + (i // 4) * 44) for i in range(12)), text(236, 360, "12", 40, "#5b3fc4"), text(330, 110, "Stop at twelve!", 30), kid(560, 450, "#3a7ac0"), bg=PINK),
        svg(row(10, 80, 200, 46, lambda x, y: balloon(x, y, "#4a90d9")), row(5, 140, 330, 46, lambda x, y: balloon(x, y, "#e64a4a")),
            text(560, 340, "10 and 5", 30), kid(600, 470, "#3a7ac0"), bg=PINK),
        svg(row(10, 80, 200, 46, lambda x, y: balloon(x, y, "#4a90d9")), row(5, 140, 330, 46, lambda x, y: balloon(x, y, "#e64a4a")),
            text(560, 340, "exactly 15", 30), adult(620, 440, "#f08a24", "#5b3a1e", long_hair=True), bg=PINK),
        svg("".join(sticker(90 + (i % 6) * 40, 200 + (i // 6) * 44) for i in range(12)), text(190, 330, "12 stickers", 32, "#5b3fc4"),
            '<g transform="translate(400,150) scale(0.6)">' + "".join(balloon((i % 5) * 70, (i // 5) * 110) for i in range(15)) + "</g>",
            text(520, 400, "15 balloons", 32, "#5b3fc4"), text(350, 90, "Just enough!", 32), bg=PINK),
    ],
    comprehension=[
        Q("How many stickers did Ms. Ruiz ask for?", "twelve", "twenty", "ten", 1, LOOK(1), "Ms. Ruiz said, “Please bring me 12 stickers.”"),
        Q("Where did Eli put the stickers he counted?", "in a cup", "in a bag", "in a box", 3, LOOK(3), "Eli counted stickers into a cup."),
        Q("What did Eli do when he said twelve?", "He stopped counting", "He took one more", "He started over", 4, LOOK(4), "When Eli said twelve, he stopped."),
        Q("How did Eli count 15 balloons?", "10 balloons, then 5 more", "5 balloons, then 5 more", "12 balloons, then 1 more", 5, LOOK(5), "Eli counted 10 balloons, then 5 more."),
        Q("What is the big idea of this story?", "Stop counting at the number you need", "Always take the whole pile of things", "Count only up to ten every single time",
          7, LAST, "Eli stops counting at the number he needs. Then he has just enough."),
    ],
    grammar=[
        Q("Which word is a number word?", "twelve", "sticker", "party", 4, LOOK(4), "Twelve is a number word. It tells how many stickers.",
          T("A <b>number word</b> tells <b>how many</b>, like <b>twelve</b> stickers.",
            "<b>数字词</b>告诉我们<b>有多少</b>，比如 <b>twelve</b> stickers（十二张贴纸）。")),
        Q("Please bring me 12 stickers. Which word is a polite word?", "Please", "bring", "stickers", 1, LOOK(1), "Please is a polite word we use when we ask.",
          T("We say <b>please</b> to ask in a <b>polite</b> way, like <b>Please bring me a cup.</b>",
            "我们请别人帮忙时说 <b>please</b>（请），这样很<b>有礼貌</b>，比如 <b>Please bring me a cup.</b>（请给我拿一个杯子。）")),
        Q("Which word means more than one balloon?", "balloons", "balloon", "bubble", 5, LOOK(5), "Balloons ends with s, so it means more than one.",
          T("Add <b>s</b> to show <b>more than one</b>, like <b>balloon</b> and <b>balloons</b>.",
            "加上 <b>s</b> 表示<b>不止一个</b>，比如 <b>balloon</b>（一个气球）和 <b>balloons</b>（好几个气球）。")),
    ],
    vocabulary=[
        Q("‘Pile’ means ___.", "a lot of things on top of each other", "one single thing sitting all by itself", "a long line of things in a row", 2, LOOK(2), "Eli had a big pile of stickers."),
        Q("‘Enough’ means ___.", "as many as you need", "fewer than you need", "none of them at all", 7, LAST, "Eli stops at the number he needs, so he has just enough."),
        Q("‘Exactly’ means ___.", "not one more and not one less", "a whole lot more than you really need", "a little less than you need", 6, LOOK(6), "There were exactly 15 balloons, not one more and not one less."),
    ],
)
