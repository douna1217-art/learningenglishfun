"""Grade 1 Math, batch 1: five books so every Grade 1 unit has at least four (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_g1_batch_1.py ; then register.

Rules the pictures follow (from the Kindergarten review): every number in the text is drawn exactly;
a group that joins later is drawn after the first group, set apart and marked "N more"; two groups
are split by a gap and a divider and labelled; what happens in the text is drawn (a pop, a gift);
a page shows only what it teaches; the same thing keeps the same colour on every page."""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row

TEMPLATE = "missing-numbers-in-equations"
GRADE, BAND, MINUTES = "Grade 1", "Beginning Reader", "7 min"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb"
P = "#5b3fc4"          # labels
INK = "#2c2933"


def mark(x, y, w, h, label, lx=None, ly=None, size=26):
    """a solid outline round a group, with its label above"""
    return rect(x, y, w, h, "none", P, 4, 14) + text(lx if lx is not None else x + w // 2, ly if ly is not None else y - 14, label, size, P)


def divider(x, y1, y2):
    return line(x, y1, x, y2, P, 5)


# ================================================================ 1  Unit 1: Our Class Vote (1.MD.4)
def cat(x, y, s=1.0):
    r = 22 * s
    return (poly([(x - r, y - r * 0.2), (x - r * 0.85, y - r * 1.25), (x - r * 0.25, y - r * 0.8)], "#f0a35e", "#8a5a2b", 2)
            + poly([(x + r, y - r * 0.2), (x + r * 0.85, y - r * 1.25), (x + r * 0.25, y - r * 0.8)], "#f0a35e", "#8a5a2b", 2)
            + circle(x, y, int(r), "#f0a35e", "#8a5a2b", 2) + circle(x - 8 * s, y - 4 * s, 2.5, INK, INK, 1) + circle(x + 8 * s, y - 4 * s, 2.5, INK, INK, 1)
            + poly([(x - 3 * s, y + 4 * s), (x + 3 * s, y + 4 * s), (x, y + 8 * s)], "#d9453c", "#d9453c", 1)
            + line(x - 6 * s, y + 7 * s, x - 22 * s, y + 4 * s, INK, 1.5) + line(x + 6 * s, y + 7 * s, x + 22 * s, y + 4 * s, INK, 1.5))


def dog(x, y, s=1.0):
    r = 22 * s
    return ('<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="#7a5a3a" stroke="#4a3520" stroke-width="2"/>' % (x - r, y + 2, 9 * s, 17 * s)
            + '<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="#7a5a3a" stroke="#4a3520" stroke-width="2"/>' % (x + r, y + 2, 9 * s, 17 * s)
            + circle(x, y, int(r), "#c79a5e", "#4a3520", 2) + circle(x - 8 * s, y - 5 * s, 2.5, INK, INK, 1) + circle(x + 8 * s, y - 5 * s, 2.5, INK, INK, 1)
            + '<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="%s"/>' % (x, y + 6 * s, 5 * s, 4 * s, INK))


def fish(x, y, fill="#4a90d9", s=1.0):
    return ('<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="%s" stroke="#2f5f8f" stroke-width="2"/>' % (x, y, 22 * s, 13 * s, fill)
            + poly([(x - 20 * s, y), (x - 36 * s, y - 12 * s), (x - 36 * s, y + 12 * s)], fill, "#2f5f8f", 2)
            + circle(x + 11 * s, y - 3 * s, 2.5, INK, INK, 1))


PETS = [("cat", cat), ("dog", dog), ("fish", lambda x, y: fish(x + 6, y))]
VOTES = [6, 4, 2]
ROW_Y = [150, 240, 330]


def note(x, y):
    return rect(x - 17, y - 17, 34, 34, "#ffd23f", "#a07a00", 2, 3)


def chart(rows=(0, 1, 2), counts=False, notes=True, extra=""):
    """the class chart: a pet in each row and its sticky notes (one note = one vote)"""
    out = rect(40, 95, 520, 285, "#ffffff", "#b8b0c8", 3, 12)
    for i in rows:
        name, draw = PETS[i]
        y = ROW_Y[i]
        out += draw(85, y) + text(85, y + 42, name, 18, INK)
        if notes:
            out += row(VOTES[i], 160, y, 46, note)
        if counts:
            out += text(500, y + 10, str(VOTES[i]), 32, P)
    return out + extra


def tally(x, y, n):
    out = ""
    for k in range(n):
        if k % 5 == 4:
            bx = x + (k // 5) * 80
            out += line(bx - 8, y + 22, bx + 56, y - 22, INK, 4)
        else:
            out += line(x + (k // 5) * 80 + (k % 5) * 14, y - 24, x + (k // 5) * 80 + (k % 5) * 14, y + 24, INK, 4)
    return out


TEACHER = lambda x=630: adult(x, 440, "#3aa06a", "#5b3a1e", long_hair=True)
LEO = lambda x=630: kid(x, 450, "#e8823a")

BOOKS["our-class-vote"] = dict(
    title="Our Class Vote", subtitle="Counting and Comparing in a Chart", game="duck-pond", after="the-fruit-graph",
    focus=["vote", "votes", "chart", "tally", "most", "fewest", "counted"],
    pages=[
        "Ms. Park asked her class a question. “Which pet do you like best, a cat, a dog, or a fish?”",
        "Each child put one sticky note on the class chart, next to the pet they liked best. Each note was one vote.",
        "Leo counted the sticky notes. Cat had 6 votes, dog had 4 votes, and fish had 2 votes.",
        "Leo made a tally chart. He drew one tally mark for each vote. The fifth mark went across the first four.",
        "Cat got the most votes. Fish got the fewest votes.",
        "How many more votes did cat get than dog? Leo looked at the two rows. Cat had 2 more votes than dog.",
        "In all, 12 children voted, because 6 and 4 and 2 make 12. A chart helps us count and compare.",
    ],
    art=[
        svg(chart(counts=True), LEO(), bg=LILAC),
        svg(cat(170, 250, 1.6), dog(320, 250, 1.6), fish(470, 250, s=1.6), text(170, 320, "cat", 24, INK), text(320, 320, "dog", 24, INK),
            text(470, 320, "fish", 24, INK), text(320, 140, "Which pet do you like best?", 28), TEACHER(), bg=LILAC),
        svg(chart(), TEACHER(), bg=LILAC),
        svg(chart(counts=True), LEO(), bg=LILAC),
        svg(rect(40, 95, 520, 285, "#ffffff", "#b8b0c8", 3, 12),
            "".join(PETS[i][1](85, ROW_Y[i]) + text(85, ROW_Y[i] + 42, PETS[i][0], 18, INK) + tally(170, ROW_Y[i], VOTES[i]) for i in range(3)),
            LEO(), bg=LILAC),
        svg(chart(), text(480, 158, "most", 28, P), text(480, 338, "fewest", 28, P), LEO(), bg=LILAC),
        svg(chart(rows=(0, 1)), mark(320, 125, 94, 50, "2 more", lx=367, ly=112), LEO(), bg=LILAC),
        svg(chart(counts=True), text(300, 440, "6 and 4 and 2 make 12", 30, P), TEACHER(), bg=LILAC),
    ],
    comprehension=[
        Q("What did Ms. Park ask her class?", "which pet they like best", "which snack they like best", "which game they like best", 1, LOOK(1),
          "Ms. Park asked which pet they like best."),
        Q("What did each child put on the chart?", "one sticky note", "two crayons", "a gold star", 2, LOOK(2),
          "Each child put one sticky note on the class chart."),
        Q("How many votes did cat get?", "six", "four", "two", 3, LOOK(3), "Cat had 6 votes."),
        Q("Which pet got the fewest votes?", "fish", "cat", "dog", 5, LOOK(5), "Fish got the fewest votes."),
        Q("How many more votes did cat get than dog?", "two more", "four more", "six more", 6, LOOK(6), "Cat had 2 more votes than dog."),
    ],
    grammar=[
        Q("Which word names more than one child?", "children", "child", "childs", 7, LOOK(7), "Children means more than one child.",
          T("Some words change to show <b>more than one</b>. One <b>child</b>, two <b>children</b>.",
            "有些名词表示<b>不止一个</b>时会变形。一个 <b>child</b>（孩子），两个 <b>children</b>（孩子们）。")),
        Q("Cat got the most votes. Fish got the ___ votes.", "fewest", "tallest", "longest", 5, LOOK(5), "Fish got the fewest votes, the smallest number.",
          T("<b>Most</b> means the biggest number. <b>Fewest</b> means the smallest number.",
            "<b>most</b> 表示数量<b>最多</b>，<b>fewest</b> 表示数量<b>最少</b>。")),
        Q("Leo counted the sticky notes. Which word is the action?", "counted", "sticky", "notes", 3, LOOK(3), "Counted tells what Leo did.",
          T("An <b>action word</b> tells what someone does, like <b>counted</b> and <b>drew</b>.",
            "<b>动作词</b>（动词）告诉我们某人做了什么，比如 <b>counted</b>（数了）和 <b>drew</b>（画了）。")),
    ],
    vocabulary=[
        Q("‘Vote’ means ___.", "to show what you choose", "to run fast around the room", "to draw a picture of a pet", 2, LOOK(2), "Each note was one vote, a choice for a pet."),
        Q("‘Tally mark’ means ___.", "one line for each thing", "a big box of colored crayons", "a song we sing in class", 4, LOOK(4), "Leo drew one tally mark for each vote."),
        Q("‘Chart’ means ___.", "a page that shows what we counted", "a book with a very long story", "a toy that rolls across the floor", 2, LOOK(2),
          "The class chart showed the votes for each pet."),
    ],
)


# ================================================================ 2  Unit 2: Eight Marbles, Many Ways (1.OA.1 put together / take apart)
RED, BLUEM, GRN = "#e64a4a", "#4a90d9", "#3aa06a"


def marble(x, y, fill, r=14):
    return circle(x, y, r, fill, "#3a3a3a", 2) + circle(x - r // 3, y - r // 3, max(2, r // 4), "#ffffff", "#ffffff", 0)


def jar(x, y, w=170, h=150):
    return (rect(x, y, w, h, "#e9f4fb", "#6a9ab5", 4, 22) + rect(x + 10, y - 22, w - 20, 24, "#c79a5e", "#7a5a2b", 3, 6))


def cup(x, y, w=124, h=118):
    """a clear cup, (x, y) its top left corner"""
    return poly([(x, y), (x + w, y), (x + w - 12, y + h), (x + 12, y + h)], "#e9f4fb", "#6a9ab5", 4)


def in_cup(x, y, n, fill, w=124):
    """n marbles in rows of 4 inside the cup at (x, y)"""
    out = ""
    rows = [min(4, n - k) for k in range(0, n, 4)]
    for ri, cnt in enumerate(rows):
        x0 = x + w // 2 - (cnt - 1) * 13
        out += row(cnt, x0, y + 90 - ri * 30, 26, lambda a, b: marble(a, b, fill, 12))
    return out


def cups(a, b, labels=True):
    out = cup(110, 200) + in_cup(110, 200, a, GRN) + cup(330, 200) + in_cup(330, 200, b, GRN)
    if labels:
        out += text(172, 360, str(a), 34, P) + text(392, 360, str(b), 34, P)
    return out


def split_row(y, a, b, x0=110, gap=34):
    """a marbles, a divider, b marbles, all green, in one line"""
    xs = [x0 + i * gap for i in range(a)] + [x0 + (a + 1) * gap + i * gap for i in range(b)]
    return "".join(marble(x, y, GRN, 13) for x in xs) + divider(x0 + a * gap, y - 22, y + 22)


AVA = lambda x=620: kid(x, 450, "#9a6ad0", long_hair=True)
MOM = lambda x=650: adult(x, 440, "#e8823a", "#2c2933", long_hair=True)

BOOKS["eight-marbles-many-ways"] = dict(
    title="Eight Marbles, Many Ways", subtitle="Putting Together and Taking Apart", game="story", after="word-problems-add-to-or-take-from",
    focus=["marbles", "together", "split", "way", "cup", "jar"],
    pages=[
        "Ava had 5 red marbles and 3 blue marbles. She put them together in one jar.",
        "Now there were 8 marbles in the jar, because 5 and 3 make 8.",
        "The next day, Ava had 8 green marbles and two cups. “Can you split them into two groups?” asked Mom.",
        "Ava put 6 marbles in one cup and 2 marbles in the other cup. 6 and 2 make 8.",
        "Then she tried again. This time she put 4 marbles in each cup. 4 and 4 make 8.",
        "Ava found one more way. She put 7 marbles in one cup and 1 marble in the other. Every way still had 8 marbles in all.",
        "Ava learned that we can put groups together, or take one group apart in many ways.",
    ],
    art=[
        svg(jar(60, 200), row(5, 85, 320, 30, lambda x, y: marble(x, y, RED)), row(3, 115, 280, 30, lambda x, y: marble(x, y, BLUEM)),
            cup(290, 220) + in_cup(290, 220, 6, GRN) + cup(440, 220) + in_cup(440, 220, 2, GRN), AVA(640), bg=CREAM),
        svg(row(5, 90, 260, 34, lambda x, y: marble(x, y, RED)), divider(268, 235, 285), row(3, 300, 260, 34, lambda x, y: marble(x, y, BLUEM)),
            text(158, 320, "5", 34, P), text(334, 320, "3", 34, P), jar(430, 200, 130, 130),
            line(390, 260, 420, 260, INK, 5), poly([(432, 260), (418, 250), (418, 270)], INK, INK, 1), AVA(640), bg=CREAM),
        svg(jar(170, 190, 200, 150), row(5, 210, 305, 30, lambda x, y: marble(x, y, RED)), row(3, 240, 265, 30, lambda x, y: marble(x, y, BLUEM)),
            text(270, 160, "8 in all", 30, P), AVA(), bg=CREAM),
        svg(row(8, 120, 140, 40, lambda x, y: marble(x, y, GRN)), cup(110, 220), cup(330, 220), MOM(), AVA(560), bg=CREAM),
        svg(cups(6, 2), text(280, 140, "6 and 2 make 8", 30, P), AVA(), bg=CREAM),
        svg(cups(4, 4), text(280, 140, "4 and 4 make 8", 30, P), AVA(), bg=CREAM),
        svg(cups(7, 1), text(280, 140, "7 and 1 make 8", 30, P), AVA(), bg=CREAM),
        svg(split_row(150, 6, 2), text(470, 160, "6 and 2", 26, P), split_row(240, 4, 4), text(470, 250, "4 and 4", 26, P),
            split_row(330, 7, 1), text(470, 340, "7 and 1", 26, P), AVA(630), bg=CREAM),
    ],
    comprehension=[
        Q("How many red marbles did Ava have?", "five", "three", "eight", 1, LOOK(1), "Ava had 5 red marbles."),
        Q("Where did Ava put the red and blue marbles?", "in one jar", "in a box", "in her bag", 1, LOOK(1), "She put them together in one jar."),
        Q("What did Mom ask Ava to do?", "split them into two groups", "count them all by twos again", "put them in one long line", 3, LOOK(3),
          "Mom asked, can you split them into two groups?"),
        Q("How many marbles went in each cup the second time?", "four", "three", "two", 5, LOOK(5), "This time she put 4 marbles in each cup."),
        Q("What is the big idea of this story?", "A group can be split in many ways", "Marbles must all be one color", "A jar can hold only five", 7, LAST,
          "We can take one group apart in many ways."),
    ],
    grammar=[
        Q("Which word names more than one marble?", "marbles", "marble", "marbled", 1, LOOK(1), "Marbles ends with s, so it means more than one.",
          T("Add <b>s</b> to a naming word to show <b>more than one</b>, like <b>marble</b> and <b>marbles</b>.",
            "在名词后面加 <b>s</b> 表示<b>不止一个</b>，比如 <b>marble</b>（一颗弹珠）和 <b>marbles</b>（好几颗弹珠）。")),
        Q("Ava put 6 marbles in one cup ___ 2 marbles in the other cup.", "and", "but", "so", 4, LOOK(4), "And joins the two parts of the sentence.",
          T("<b>And</b> joins two things together, like <b>6 and 2</b>.",
            "<b>and</b> 把两样东西连在一起，比如 <b>6 and 2</b>（6 和 2）。")),
        Q("“Can you split them into two groups?” What mark ends this sentence?", "a question mark", "a period at the end", "a comma in the middle", 3, LOOK(3),
          "Mom asked something, so the sentence ends with a question mark.",
          T("A sentence that <b>asks</b> something ends with a <b>question mark</b>.",
            "<b>提问</b>的句子用<b>问号</b>结尾。")),
    ],
    vocabulary=[
        Q("‘Split’ means ___.", "to break into parts", "to glue it together", "to count it again", 3, LOOK(3), "Ava split the 8 marbles into two groups."),
        Q("‘Together’ means ___.", "in one group", "far apart", "one at a time", 1, LOOK(1), "Ava put the red and blue marbles together in one jar."),
        Q("‘Way’ means ___.", "how you do something", "a kind of food", "a very loud noise", 6, LOOK(6), "Ava found one more way to split the marbles."),
    ],
)


# ================================================================ 3  Unit 2: How Many More Does Ben Have? (1.OA.1 compare)
BEN_C, MIA_C = "#4a90d9", "#e65a7a"


def card(x, y, fill):
    return rect(x - 17, y - 23, 34, 46, fill, "#3a3a3a", 2, 5) + rect(x - 10, y - 16, 20, 32, "#ffffff", "#ffffff", 0, 3)


CX = [130 + i * 44 for i in range(9)]       # card columns, the same on every page
BEN_Y, MIA_Y = 180, 290


def rows(mia=6, pairs=False):
    out = text(70, BEN_Y + 8, "Ben", 22, INK) + text(70, MIA_Y + 8, "Mia", 22, INK)
    out += "".join(card(x, BEN_Y, BEN_C) for x in CX)
    out += "".join(card(x, MIA_Y, MIA_C) for x in CX[:mia])
    if pairs:
        out += "".join(line(x, BEN_Y + 28, x, MIA_Y - 28, INK, 3) for x in CX[:mia])
    return out


BEN = lambda x=600: kid(x, 450, "#3a7ac0")
MIA = lambda x=660: kid(x, 450, "#e65a7a", long_hair=True)

BOOKS["how-many-more-does-ben-have"] = dict(
    title="How Many More Does Ben Have?", subtitle="Comparing Two Groups", game="story", after="eight-marbles-many-ways",
    focus=["cards", "more", "fewer", "partner", "same", "rows"],
    pages=[
        "Ben had 9 cards. Mia had 6 cards. “Who has more?” asked Mia.",
        "They lined up their cards in two rows, one card under another.",
        "Every one of Mia’s cards had a partner in Ben’s row. Three of Ben’s cards had no partner.",
        "So Ben had 3 more cards than Mia. 9 is 3 more than 6.",
        "We can also say that Mia had 3 fewer cards than Ben. 6 is 3 fewer than 9.",
        "Then Grandpa gave Mia 3 more cards. Now Mia had 9 cards too.",
        "Ben and Mia had the same number of cards. Lining things up helps you see how many more or how many fewer.",
    ],
    art=[
        svg(rows(pairs=True), mark(CX[6] - 22, BEN_Y - 32, 3 * 44, 64, "3 more", ly=BEN_Y - 46), BEN(), MIA(), bg=BLUE),
        svg("".join(card(130 + (i % 3) * 44, 150 + (i // 3) * 56, BEN_C) for i in range(9)), text(174, 350, "Ben", 24, INK),
            "".join(card(380 + (i % 3) * 44, 178 + (i // 3) * 56, MIA_C) for i in range(6)), text(424, 350, "Mia", 24, INK), BEN(), MIA(), bg=BLUE),
        svg(rows(), BEN(), MIA(), bg=BLUE),
        svg(rows(pairs=True), mark(CX[6] - 22, BEN_Y - 32, 3 * 44, 64, "no partner", ly=BEN_Y - 46), BEN(), MIA(), bg=BLUE),
        svg(rows(pairs=True), mark(CX[6] - 22, BEN_Y - 32, 3 * 44, 64, "3 more", ly=BEN_Y - 46), BEN(), MIA(), bg=BLUE),
        svg(rows(pairs=True), text(CX[7], MIA_Y + 8, "3 fewer", 26, P), BEN(), MIA(), bg=BLUE),
        svg(rows(mia=9), mark(CX[6] - 22, MIA_Y - 32, 3 * 44, 64, "3 more", ly=MIA_Y + 62), adult(640, 440, "#7a5a3a", "#d8d8d8"), MIA(560), bg=BLUE),
        svg(rows(mia=9, pairs=True), text(CX[4], 380, "same number", 28, P), BEN(), MIA(), bg=BLUE),
    ],
    comprehension=[
        Q("How many cards did Ben have?", "nine", "six", "three", 1, LOOK(1), "Ben had 9 cards."),
        Q("How did Ben and Mia compare their cards?", "They lined them up in rows", "They put them all in a box", "They traded every card", 2, LOOK(2),
          "They lined up their cards in two rows."),
        Q("How many of Ben’s cards had no partner?", "three", "six", "nine", 3, LOOK(3), "Three of Ben’s cards had no partner."),
        Q("Who had fewer cards at first?", "Mia", "Ben", "Mom", 5, LOOK(5), "Mia had 3 fewer cards than Ben."),
        Q("How many cards did Mia have at the end?", "nine", "six", "three", 6, LOOK(6), "Grandpa gave Mia 3 more, so now Mia had 9 cards too."),
    ],
    grammar=[
        Q("“Who has more?” Which word starts this question?", "Who", "has", "more", 1, LOOK(1), "Who is a question word. It starts the question.",
          T("<b>Who</b> is a question word. We use it to ask about a person.",
            "<b>Who</b> 是疑问词，用来问<b>是谁</b>。")),
        Q("Which word is the opposite of more?", "fewer", "many", "bigger", 5, LOOK(5), "Fewer is the opposite of more.",
          T("<b>More</b> means a bigger number. <b>Fewer</b> means a smaller number.",
            "<b>more</b> 表示<b>更多</b>，<b>fewer</b> 表示<b>更少</b>。")),
        Q("Which word names more than one card?", "cards", "card", "cart", 1, LOOK(1), "Cards ends with s, so it means more than one.",
          T("Add <b>s</b> to a naming word to show <b>more than one</b>, like <b>card</b> and <b>cards</b>.",
            "在名词后面加 <b>s</b> 表示<b>不止一个</b>，比如 <b>card</b>（一张卡片）和 <b>cards</b>（好几张卡片）。")),
    ],
    vocabulary=[
        Q("‘Partner’ means ___.", "one that goes with another", "one that is left all alone", "one that is very big", 3, LOOK(3),
          "Each of Mia’s cards had a partner in Ben’s row."),
        Q("‘Fewer’ means ___.", "not as many", "a lot more", "just the same", 5, LOOK(5), "6 is 3 fewer than 9, so Mia did not have as much."),
        Q("‘Same’ means ___.", "not different at all", "bigger than before", "smaller than before", 7, LAST, "Ben and Mia had the same number of cards."),
    ],
)


# ================================================================ 4  Unit 5: Make a New Ten (1.NBT.4)
OLD, NEW = "#4a90d9", "#f08a24"
S = 22                                   # cube size


def cube(x, y, fill):
    return rect(x, y, S, S, fill, "#3a3a3a", 2, 3)


def rod(x, colors, y=110):
    """a stick of ten cubes, top to bottom"""
    return "".join(cube(x, y + i * S, c) for i, c in enumerate(colors))


def ones(x, y, colors, gap=28):
    return "".join(cube(x + i * gap, y, c) for i, c in enumerate(colors))


RODS2 = rod(120, [OLD] * 10) + rod(160, [OLD] * 10)
NEW_ROD = [OLD] * 7 + [NEW] * 3
NOAH = lambda x=640: kid(x, 450, "#3aa06a")
JUNE = lambda x=640: kid(x, 450, "#e65a7a", long_hair=True)

BOOKS["make-a-new-ten"] = dict(
    title="Make a New Ten", subtitle="Adding Ones to a Two-Digit Number", game="beads", after="adding-two-digit-numbers",
    focus=["tens", "ones", "ten", "snapped", "loose", "enough", "first"],
    pages=[
        "Noah had 27 cubes. He had 2 sticks of ten and 7 loose cubes.",
        "His friend June gave him 5 more cubes.",
        "Noah added the ones first. 7 ones and 5 ones make 12 ones.",
        "12 ones are enough to make a new ten. Noah snapped 10 of the ones together to make a new stick.",
        "Now Noah had 3 tens and 2 ones.",
        "3 tens and 2 ones make 32. So 27 plus 5 equals 32.",
        "Noah learned that when the ones make ten or more, you can make a new ten.",
    ],
    art=[
        svg(RODS2, rod(200, NEW_ROD), ones(250, 308, [NEW, NEW]), text(330, 80, "27 + 5 = 32", 34, INK), NOAH(), bg=GREEN),
        svg(RODS2, ones(220, 318, [OLD] * 7), text(152, 370, "2 tens", 24, P), text(304, 370, "7 ones", 24, P), text(250, 70, "27", 40, INK), NOAH(), bg=GREEN),
        svg(RODS2, ones(220, 318, [OLD] * 7), ones(430, 318, [NEW] * 5), mark(420, 306, 146, 46, "5 more"), JUNE(), bg=GREEN),
        svg(RODS2, ones(220, 318, [OLD] * 7), divider(418, 300, 360), ones(430, 318, [NEW] * 5),
            text(304, 390, "7", 28, P), text(487, 390, "5", 28, P), text(390, 270, "12 ones", 30, P), NOAH(), bg=GREEN),
        svg(RODS2, rod(220, NEW_ROD), mark(212, 100, 38, 236, "new ten", ly=88), ones(300, 318, [NEW, NEW]), text(328, 390, "2 ones", 24, P), NOAH(), bg=GREEN),
        svg(RODS2, rod(200, NEW_ROD), ones(270, 318, [NEW, NEW]), text(172, 370, "3 tens", 24, P), text(298, 370, "2 ones", 24, P), NOAH(), bg=GREEN),
        svg(RODS2, rod(200, NEW_ROD), ones(270, 318, [NEW, NEW]), text(172, 370, "3 tens", 24, P), text(298, 370, "2 ones", 24, P),
            text(400, 80, "27 + 5 = 32", 34, INK), NOAH(), bg=GREEN),
        svg(ones(60, 160, [OLD] * 7 + [NEW] * 5, gap=26), text(200, 130, "12 ones", 28, P),
            line(380, 172, 420, 172, INK, 5), poly([(432, 172), (418, 162), (418, 182)], INK, INK, 1),
            rod(450, NEW_ROD, y=90), ones(500, 288, [NEW, NEW]), text(440, 345, "1 ten", 24, P), text(560, 345, "2 ones", 24, P), NOAH(640), bg=GREEN),
    ],
    comprehension=[
        Q("How many cubes did Noah have at first?", "27", "32", "5", 1, LOOK(1), "Noah had 27 cubes."),
        Q("Who gave Noah 5 more cubes?", "June", "Sam", "Lily", 2, LOOK(2), "His friend June gave him 5 more cubes."),
        Q("What did Noah add first?", "the ones", "the tens", "the sticks", 3, LOOK(3), "Noah added the ones first."),
        Q("What did Noah make with 10 of the ones?", "a new ten", "a tall tower", "a big circle", 4, LOOK(4), "Noah snapped 10 of the ones together to make a new ten."),
        Q("What is 27 plus 5?", "32", "22", "212", 6, LOOK(6), "3 tens and 2 ones make 32."),
    ],
    grammar=[
        Q("Noah snapped the cubes together. Which word is the action?", "snapped", "Noah", "cubes", 4, LOOK(4), "Snapped tells what Noah did.",
          T("An <b>action word</b> tells what someone does, like <b>snapped</b> and <b>added</b>.",
            "<b>动作词</b>（动词）告诉我们某人做了什么，比如 <b>snapped</b>（扣在一起）和 <b>added</b>（加了）。")),
        Q("His friend June gave him 5 more cubes. Which word names a person?", "June", "cubes", "more", 2, LOOK(2), "June is a name, so it starts with a capital J.",
          T("A person’s <b>name</b> starts with a <b>capital letter</b>, like <b>June</b> and <b>Noah</b>.",
            "人的<b>名字</b>第一个字母要<b>大写</b>，比如 <b>June</b> 和 <b>Noah</b>。")),
        Q("Noah added the ones first. Which word tells when?", "first", "ones", "added", 3, LOOK(3), "First tells which step came before the others.",
          T("<b>First</b> tells what happens <b>before</b> everything else.",
            "<b>first</b> 表示<b>第一步</b>，最先做的事。")),
    ],
    vocabulary=[
        Q("‘Loose’ means ___.", "not stuck to the others", "snapped tightly together", "painted bright red", 1, LOOK(1),
          "The 7 loose cubes were not stuck to a stick."),
        Q("‘Snapped’ means ___.", "pushed together with a click", "broke into tiny bits", "rolled across the floor", 4, LOOK(4),
          "Noah snapped 10 cubes together to make a new stick."),
        Q("‘Enough’ means ___.", "as many as you need", "fewer than you need", "none at all", 4, LOOK(4), "12 ones are enough to make a new ten."),
    ],
)


# ================================================================ 5  Unit 6: Paper Clip Measuring (1.MD.2)
CLIP = 48                                # one paper clip long


def clip(x, y):
    """a paper clip lying flat, its left end at x"""
    return ('<rect x="%d" y="%d" width="%d" height="16" rx="8" fill="none" stroke="#7a8aa0" stroke-width="3"/>' % (x + 1, y - 8, CLIP - 2)
            + '<rect x="%d" y="%d" width="%d" height="8" rx="4" fill="none" stroke="#7a8aa0" stroke-width="3"/>' % (x + 8, y - 4, CLIP - 20))


def clips(x, y, n, numbers=False):
    out = "".join(clip(x + i * CLIP, y) for i in range(n))
    if numbers:
        out += "".join(text(x + i * CLIP + CLIP // 2, y + 36, str(i + 1), 20, P) for i in range(n))
    return out


def pencil(x, y, n=5):
    L = n * CLIP
    return (rect(x, y - 12, 26, 24, "#f2a1b5", "#8a5a6a", 2, 4) + rect(x + 22, y - 12, L - 58, 24, "#ffd23f", "#a07a00", 2, 2)
            + poly([(x + L - 36, y - 12), (x + L, y), (x + L - 36, y + 12)], "#f3d9a8", "#8a6a3a", 2)
            + poly([(x + L - 10, y - 4), (x + L, y), (x + L - 10, y + 4)], INK, INK, 1))


def book(x, y, n=8):
    return rect(x, y - 30, n * CLIP, 60, "#3aa06a", "#24673f", 3, 4) + rect(x + 10, y - 20, n * CLIP - 20, 8, "#ffffff", "#ffffff", 0, 2)


def eraser(x, y, n=2):
    return rect(x, y - 16, n * CLIP, 32, "#f2a1b5", "#8a5a6a", 2, 8)


def clip_box(x, y):
    return rect(x, y, 110, 70, "#c79a5e", "#7a5a2b", 3, 6) + clip(x + 10, y + 22) + clip(x + 52, y + 22) + clip(x + 30, y + 46)


LUCY = lambda x=630: kid(x, 450, "#f4b942", long_hair=True)

BOOKS["paper-clip-measuring"] = dict(
    title="Paper Clip Measuring", subtitle="How Long Is It?", game="rescue", after="ordering-by-length",
    focus=["measure", "measured", "clips", "gaps", "overlaps", "longer", "long"],
    pages=[
        "Lucy wanted to know how long her pencil was. She got a box of paper clips.",
        "She lined up the paper clips end to end under the pencil, with no gaps and no overlaps.",
        "Lucy counted the clips. One, two, three, four, five. The pencil was 5 paper clips long.",
        "Next, Lucy measured her book. The book was 8 paper clips long.",
        "The book was longer than the pencil, because 8 is more than 5.",
        "Then Lucy measured her eraser. It was only 2 paper clips long.",
        "Lucy learned to line up clips end to end, with no gaps and no overlaps, to measure how long something is.",
    ],
    art=[
        svg(pencil(110, 150), clips(110, 190, 5), book(110, 290), clips(110, 340, 8), LUCY(), bg=BLUE),
        svg(pencil(150, 220), clip_box(420, 280), LUCY(), bg=BLUE),
        svg(pencil(150, 220), clips(150, 260, 5), text(270, 320, "no gaps, no overlaps", 26, P), LUCY(), bg=BLUE),
        svg(pencil(150, 220), clips(150, 260, 5, numbers=True), text(270, 150, "5 paper clips long", 28, P), LUCY(), bg=BLUE),
        svg(book(100, 210), clips(100, 260, 8, numbers=True), text(292, 140, "8 paper clips long", 28, P), LUCY(), bg=BLUE),
        svg(pencil(100, 150), clips(100, 188, 5), text(380, 178, "5", 32, P), book(100, 280), clips(100, 330, 8), text(520, 342, "8", 32, P),
            text(300, 400, "The book is longer.", 26, P), LUCY(), bg=BLUE),
        svg(eraser(200, 220), clips(200, 260, 2, numbers=True), text(248, 150, "2 paper clips long", 28, P), LUCY(), bg=BLUE),
        svg(eraser(100, 130), clips(100, 162, 2), text(230, 168, "2", 28, P), pencil(100, 230), clips(100, 264, 5), text(370, 270, "5", 28, P),
            book(100, 340), clips(100, 388, 8), text(520, 394, "8", 28, P), LUCY(), bg=BLUE),
    ],
    comprehension=[
        Q("What did Lucy use to measure?", "paper clips", "her hands", "a ruler", 1, LOOK(1), "She got a box of paper clips."),
        Q("How long was the pencil?", "5 paper clips", "8 paper clips", "2 paper clips", 3, LOOK(3), "The pencil was 5 paper clips long."),
        Q("How long was the book?", "8 paper clips", "5 paper clips", "9 paper clips", 4, LOOK(4), "The book was 8 paper clips long."),
        Q("Which was longer, the book or the pencil?", "the book", "the pencil", "the eraser", 5, LOOK(5), "The book was longer than the pencil."),
        Q("How should the clips be lined up?", "end to end with no gaps", "in a big messy pile", "far apart from each other", 2, LOOK(2),
          "She lined up the clips end to end, with no gaps and no overlaps."),
    ],
    grammar=[
        Q("The book was longer than the pencil. Which word compares the two things?", "longer", "pencil", "than", 5, LOOK(5),
          "Longer compares the book and the pencil.",
          T("Add <b>er</b> to compare two things, like <b>long</b> and <b>longer</b>.",
            "在形容词后面加 <b>er</b> 可以比较两样东西：<b>long</b>（长），<b>longer</b>（更长）。")),
        Q("Which word names more than one clip?", "clips", "clip", "clap", 3, LOOK(3), "Clips ends with s, so it means more than one.",
          T("Add <b>s</b> to a naming word to show <b>more than one</b>, like <b>clip</b> and <b>clips</b>.",
            "在名词后面加 <b>s</b> 表示<b>不止一个</b>，比如 <b>clip</b>（一个回形针）和 <b>clips</b>（好几个回形针）。")),
        Q("Lucy measured her eraser. Which word is the action?", "measured", "eraser", "Lucy", 6, LOOK(6), "Measured tells what Lucy did.",
          T("An <b>action word</b> tells what someone does, like <b>measured</b> and <b>counted</b>.",
            "<b>动作词</b>（动词）告诉我们某人做了什么，比如 <b>measured</b>（量了）和 <b>counted</b>（数了）。")),
    ],
    vocabulary=[
        Q("‘Measure’ means ___.", "find out how long it is", "make it much shorter", "paint it a bright color", 7, LAST,
          "Lucy used clips to measure how long something is."),
        Q("‘Gap’ means ___.", "an empty space between things", "a pile of things on top", "a bright and happy color", 2, LOOK(2),
          "There were no gaps, no empty spaces, between the clips."),
        Q("‘Overlap’ means ___.", "to lie partly on top of another", "to sit far away from another", "to be the same color as another", 2, LOOK(2),
          "No overlaps means no clip lay on top of another clip."),
    ],
)
