"""Grade 1 Computer Science, batch 1: five books so every Grade 1 unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_g1_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, text, circle, rect, poly, line, row
from cs_art import tablet, laptop, monitor, router, waves, wire, envelope, house, desk, sun, tree, robot, check_mark, cross, arrow, server, INK

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "keep-it-secret-passwords"
GRADE, BAND, MINUTES = "Grade 1", "Beginning Reader", "7 min"
BOOKS = {}

CREAM, BLUE, GREEN, PINK, LILAC, SAND = "#fdf3e1", "#e6f2fb", "#eef8de", "#fbe9f0", "#efeafb", "#f7efe2"
FLOOR = "#e8d8bf"
room = lambda c=FLOOR: rect(-90, 380, 880, 160, c, c, 0, 0)


def person(x, shirt, hair="#5b3a1e", long_hair=False, skin="#f6c99a"):
    return kid(x, 400, shirt, hair, skin, 1.4, long_hair=long_hair)


def grown(x, shirt, hair="#2c2933", long_hair=False, skin="#e0a878"):
    return kid(x, 370, shirt, hair, skin, 1.9, "#5a4a3a", long_hair)


# ---------------------------------------------------------------- 1  Unit 2: Networks
def drawing(w=126, h=81):
    return rect(0, 0, w, h, "#ffffff", INK, 0, 0) + sun(w - 28, 22, 12) + house(46, h - 4, .42)


def packet(x, y, c="#f4b942"):
    return rect(x - 13, y - 13, 26, 26, c, INK, 2.5, 5)


ana = lambda x=470: person(x, "#e65a7a", "#2c2933", True, "#d9a074")
grandma = lambda x=560: grown(x, "#7a6ab0", "#d8d8d8", True)
net = lambda: (wire([(120, 250), (260, 160), (420, 250), (580, 160)], "#4a90d9", 6) + router(260, 175, .55) + router(420, 265, .55)
               + "".join(packet(x, y, c) for (x, y), c in zip([(185, 205), (335, 200), (500, 205)], ["#f4b942", "#f26b5b", "#3aa55c"])))
BOOKS["an-email-for-grandma"] = dict(
    title="An Email for Grandma", subtitle="How a Message Travels", after="keep-it-secret-passwords", unit=2,
    focus=["email", "address", "send", "packets", "network", "pieces", "travels"],
    pages=[
        "Ana made a picture for Grandma. Grandma lives far away, in another city.",
        "Dad helped Ana take a photo of her picture. Then they wrote an email.",
        "Ana typed Grandma's email address. The address tells the email where to go.",
        "Ana pressed Send. The email split into tiny pieces called packets.",
        "The packets zoomed through wires and routers, across the network, to Grandma's city.",
        "At Grandma's computer, the packets joined back together. Grandma saw the picture!",
        "An email travels through the internet in tiny packets. The address helps it find the right person.",
    ],
    art=[
        svg(laptop(150, 300, inner=drawing(150, 98), w=170), net(), laptop(560, 300, inner=drawing(150, 98), w=170), envelope(350, 90, 1.2), bg=BLUE),
        svg(room(), rect(160, 140, 200, 160, "#ffffff", INK, 3, 4), sun(320, 180, 20), house(240, 290, .8), ana(450),
            house(620, 300, .5), text(620, 330, "far away", 24, "#c0392b"), bg=CREAM, ground=FLOOR),
        svg(room(), rect(120, 150, 170, 140, "#ffffff", INK, 3, 4), sun(255, 185, 18), house(190, 280, .7), tablet(400, 210, 120, 160, "#2f3342"),
            ana(500), grown(590, "#4f8a8b"), bg=CREAM, ground=FLOOR),
        svg(room(), desk(300, 330, 340), laptop(300, 320, w=220, inner=rect(14, 14, 170, 24, "#ffffff", INK, 2, 6) + text(99, 32, "To: Grandma", 16, INK, weight=700)
                                                    + '<g transform="translate(60,50)">' + drawing(80, 54) + "</g>"),
            text(300, 80, "address", 32, "#c0392b"), arrow(300, 95, 300, 140, "#c0392b"), ana(560), bg=CREAM, ground=FLOOR),
        svg(room(), envelope(200, 200, 1.6), arrow(280, 200, 360, 200, "#4a90d9"),
            row(3, 410, 170, 50, lambda x, y: packet(x, y, "#f4b942")) + row(3, 410, 230, 50, lambda x, y: packet(x, y, "#f26b5b")),
            text(460, 300, "packets", 32, "#c0392b"), ana(600), bg=BLUE, ground=FLOOR),
        svg(net(), house(120, 420, .8), house(600, 420, .8), text(350, 80, "the network", 32, "#5b3fc4"), bg=GREEN),
        svg(room(), laptop(260, 320, inner=drawing(180, 118), w=200), grandma(500), text(260, 90, "Hello, Ana!", 30, "#c0392b"), bg=PINK, ground=FLOOR),
        svg(laptop(140, 300, inner=drawing(130, 85), w=150), net(), laptop(570, 300, inner=drawing(130, 85), w=150),
            text(140, 360, "Ana", 26, INK), text(570, 360, "Grandma", 26, INK), bg=BLUE),
    ],
    comprehension=[
        Q("Where does Grandma live?", "far away in another city", "in the little house next door", "in Ana's school today", 1, LOOK(1),
          "Grandma lives far away, in another city."),
        Q("What does the email address tell the email?", "where to go", "what to draw", "when to go to sleep", 3, LOOK(3),
          "The address tells the email where to go."),
        Q("What happened when Ana pressed Send?", "the email split into packets", "the computer turned off for good", "the picture was deleted", 4, LOOK(4),
          "When Ana pressed Send, the email split into tiny pieces called packets."),
        Q("What did the packets do at Grandma's computer?", "joined back together", "got lost forever and ever", "turned into music", 6, LOOK(6),
          "At Grandma's computer, the packets joined back together."),
        Q("What is the big idea of this story?", "An email travels in packets to the right address", "Grandma likes to draw pictures of houses", "Emails only go to people in your house", 7, LAST,
          "An email travels through the internet in tiny packets, and the address helps it find the right person."),
    ],
    grammar=[
        Q("‘Ana typed ___ email address.’", "Grandma's", "Grandma", "Grandmas", 3, "The address belongs to Grandma.",
          "Grandma's shows that the address belongs to Grandma.",
          T("Add <b>'s</b> to show who owns something, like <b>Grandma's</b> address.", "在名字后面加 <b>'s</b> 表示是谁的东西，比如 <b>Grandma's</b> address，奶奶的地址。")),
        Q("‘Ana ___ Send.’", "pressed", "press", "pressing", 4, "Ana did this in the past.",
          "Pressed tells us Ana did it in the past.",
          T("Add <b>ed</b> to tell about the past, like <b>press</b> and <b>pressed</b>.", "加上 <b>-ed</b> 表示过去发生的事，比如 <b>press</b> 按，过去式是 <b>pressed</b>。")),
        Q("‘The packets zoomed ___ wires and routers.’", "through", "under", "behind", 5, "The packets go from one end of the wires to the other.",
          "Through means the packets went from one side to the other across the wires and routers.",
          T("<b>Through</b> means from one side to the other, like <b>through</b> the wires.", "<b>through</b> 表示从一头穿到另一头，比如 <b>through</b> the wires，顺着电线传过去。")),
    ],
    vocabulary=[
        Q("What is an email?", "a message sent on a computer", "a letter made of thick paper", "a big picture on the kitchen wall", 2, LOOK(2),
          "An email is a message that Ana and Dad wrote and sent on a computer."),
        Q("What are packets?", "tiny pieces of a message", "big boxes that come in the mail", "small bags of snacks", 4, LOOK(4),
          "Packets are tiny pieces that the email split into."),
        Q("What is a network?", "computers linked by wires and routers", "a big net for catching fish", "a game you play with friends at the park", 5, LOOK(5),
          "The network is the wires and routers that link computers, so packets can travel across it."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 3: Data
def apple(x, y, s=1.0):
    return circle(x, y, 17 * s, "#e0373f", INK, 2) + line(x, y - 16 * s, x + 3, y - 26 * s, "#8a5a2b", 3)


def banana(x, y, s=1.0):
    return '<path d="M%d,%d q%d,%d %d,0 q%d,%d %d,0z" fill="#ffd23f" stroke="%s" stroke-width="2"/>' % (
        x - 20 * s, y - 6 * s, 20 * s, 26 * s, 40 * s, -20 * s, 12 * s, -40 * s, INK)


def grapes(x, y, s=1.0):
    return "".join(circle(x + dx * s, y + dy * s, 7 * s, "#8e5bc6", INK, 1.5) for dx, dy in [(-8, -8), (8, -8), (0, -8), (-4, 4), (4, 4), (0, 15)])


def tally(x, y, n, h=40):
    s = ""
    for i in range(n):
        g, k = divmod(i, 5)
        if k < 4:
            s += line(x + g * 70 + k * 12, y, x + g * 70 + k * 12, y + h, INK, 4)
        else:
            s += line(x + g * 70 - 6, y + h - 4, x + g * 70 + 44, y + 4, "#c0392b", 4)
    return s


FRUIT = [(apple, 6), (banana, 3), (grapes, 4)]


def pic_graph(x, y, upto=6, rows=3):
    s = rect(x - 100, y - 40, 520, rows * 70 + 20, "#ffffff", INK, 3, 8) + line(x + 4, y - 40, x + 4, y - 20 + rows * 70, INK, 3)
    for r, (f, n) in enumerate(FRUIT[:rows]):
        s += text(x - 46, y + 7 + r * 70, ["apples", "bananas", "grapes"][r], 19, INK, weight=700)
        s += "".join(f(x + 40 + i * 60, y + r * 70) for i in range(min(n, upto)))
    return s


def tally_board(x, y):
    s = rect(x - 40, y - 40, 330, 230, "#2f6b4f", INK, 4, 8)
    for r, (f, n) in enumerate(FRUIT):
        s += f(x, y + r * 70) + tally(x + 50, y - 20 + r * 70, n).replace(INK, "#ffffff")
    return s


teacher = lambda x=600: grown(x, "#4a90d9", "#2c2933", True)
sam = lambda x=520: person(x, "#3aa06a")
BOOKS["count-it-draw-it-picture-graphs"] = dict(
    title="Count It, Draw It", subtitle="Making a Picture Graph", after="ones-and-zeros", unit=3,
    focus=["data", "tally", "vote", "graph", "picture", "most", "collect"],
    pages=[
        "Ms. Lee's class wanted to find out the favorite fruit in the room.",
        "Each kid picked one fruit. Sam made a tally mark for each vote.",
        "There were 6 votes for apples, 3 votes for bananas, and 4 votes for grapes.",
        "Then the class made a picture graph. Each picture stands for one vote.",
        "They drew 6 apples in a row, then 3 bananas, then 4 grapes.",
        "The apple row was the longest. Apples got the most votes! Bananas got the fewest.",
        "Data is information we collect. A picture graph helps us see data fast.",
    ],
    art=[
        svg(pic_graph(200, 170), sam(620), bg=CREAM),
        svg(room(), apple(160, 220, 2), banana(300, 220, 2), grapes(440, 210, 2), text(300, 110, "Which fruit do you like best?", 28, "#c0392b"),
            teacher(600), bg=CREAM, ground=FLOOR),
        svg(tally_board(110, 140), sam(560), person(640, "#f4b942", "#2c2933", True), bg=CREAM),
        svg(tally_board(80, 140), text(530, 140, "6", 40, "#c0392b") + text(530, 210, "3", 40, "#c0392b") + text(530, 280, "4", 40, "#c0392b"),
            sam(630), bg=CREAM),
        svg(pic_graph(200, 170, 1), text(480, 100, "1 picture = 1 vote", 28, "#5b3fc4"), teacher(640), bg=CREAM),
        svg(pic_graph(200, 170), sam(640), bg=CREAM),
        svg(pic_graph(200, 170), text(310, 120, "most", 30, "#c0392b"), arrow(390, 112, 520, 150, "#c0392b"), sam(640), bg=CREAM),
        svg(tally_board(30, 140), arrow(330, 230, 380, 230, "#4a90d9"), '<g transform="translate(230,30) scale(.62)">' + pic_graph(400, 170) + "</g>",
            text(350, 60, "collect, then show", 28, "#5b3fc4"), bg=CREAM),
    ],
    comprehension=[
        Q("What did Ms. Lee's class want to find out?", "the favorite fruit in the room", "the tallest kid in the room", "the best game to play", 1, LOOK(1),
          "The class wanted to find out the favorite fruit in the room."),
        Q("What did Sam make for each vote?", "a tally mark", "a fruit salad", "a paper hat", 2, LOOK(2),
          "Sam made a tally mark for each vote."),
        Q("How many votes did grapes get?", "4", "3", "6", 3, LOOK(3),
          "There were 4 votes for grapes."),
        Q("In the picture graph, what does each picture stand for?", "one vote", "ten votes", "one class", 4, LOOK(4),
          "Each picture stands for one vote."),
        Q("What is the big idea of this story?", "A picture graph helps us see data fast", "Apples are the only fruit kids eat", "Tally marks are just for playing games", 7, LAST,
          "Data is information we collect, and a picture graph helps us see data fast."),
    ],
    grammar=[
        Q("‘The apple row was the ___.’", "longest", "long", "longer", 6, "It is compared with all the other rows.",
          "Longest means longer than all the others.",
          T("Add <b>est</b> to compare three or more things, like <b>long</b> and <b>longest</b>.", "比较三样或更多东西时加 <b>-est</b>，比如 <b>long</b> 长，<b>longest</b> 最长。")),
        Q("‘Apples got the ___ votes.’", "most", "more", "many", 6, "Apples got more votes than all the other fruits.",
          "Most means the biggest number of all, and apples got the most votes.",
          T("<b>Most</b> means the biggest amount of all, like the <b>most</b> votes.", "<b>most</b> 表示最多，比如 the <b>most</b> votes，票数最多。")),
        Q("‘Bananas got the ___.’", "fewest", "fewer", "few", 6, "Bananas got less than all the other fruits.",
          "Fewest means the smallest number of all, and bananas got the fewest votes.",
          T("<b>Fewest</b> means the smallest number of all, the opposite of <b>most</b>.", "<b>fewest</b> 表示最少，和 <b>most</b> 最多意思相反。")),
    ],
    vocabulary=[
        Q("What is a vote?", "a choice that you pick", "a fruit that is round and red", "a row of pictures", 2, LOOK(2),
          "A vote is a choice. Each kid picked one fruit, and that was one vote."),
        Q("What is a picture graph?", "a chart that uses pictures to show data", "a photo of a fruit bowl", "a drawing of your whole family sitting at home", 4, LOOK(4),
          "A picture graph uses pictures to show data, and each picture stands for one vote."),
        Q("What does collect mean?", "gather things together", "throw all the things away", "draw a circle", 7, LAST,
          "Collect means to gather things together, like the class gathered votes to get data."),
    ],
)


# ---------------------------------------------------------------- 3  Unit 3: Data (storage)
def rocket(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + poly([(-10, 30), (-26, 50), (-10, 44)], "#d9453c", INK, 2)
            + poly([(10, 30), (26, 50), (10, 44)], "#d9453c", INK, 2) + poly([(-8, 46), (0, 70), (8, 46)], "#ffd23f", INK, 2)
            + '<path d="M-12,46 v-50 q12,-30 24,0 v50z" fill="#e6e9f2" stroke="%s" stroke-width="2.5"/>' % INK + circle(0, 4, 6, "#4a90d9", INK, 2) + "</g>")


def paint(w, h, rock=True):
    return rect(0, 0, w, h, "#ffffff", INK, 0, 0) + (rocket(w // 2, h // 2 - 20, h / 140) if rock else "")


def save_btn(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-50, -22, 100, 44, "#3aa55c", INK, 3, 10) + text(0, 9, "Save", 24, "#ffffff") + "</g>")


def folder(x, y, label, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-50, -36, 40, 14, "#f4b942", INK, 2.5, 3) + rect(-50, -28, 100, 66, "#f4b942", INK, 2.5, 6)
            + "</g>" + text(x, y + 66 * s, label, 20, INK, weight=700))


ben = lambda x=520: person(x, "#4a90d9")
ruiz = lambda x=610: grown(x, "#b05ab0", "#5b3a1e", True, "#c98d5c")
pc = lambda inner, x=250: desk(x, 330, 320) + monitor(x, 290, inner=inner, w=210)
BOOKS["click-save-computers-remember"] = dict(
    title="Click Save!", subtitle="Computers Remember Our Work", after="count-it-draw-it-picture-graphs", unit=3,
    focus=["save", "file", "storage", "remember", "lost", "opened", "data"],
    pages=[
        "Ben drew a rocket on the class computer. It had red fins and a yellow flame.",
        "The bell rang. Ben shut the computer off fast. He forgot to save his work.",
        "The next day, Ben's rocket was gone! The computer did not remember it.",
        "Ms. Ruiz showed Ben the Save button. Saving keeps your work in storage inside the computer.",
        "Ben drew a new rocket. He gave the file a name, Ben's Rocket, and clicked Save.",
        "The next day, Ben opened his file. His rocket was still there, safe and sound!",
        "A computer can remember data when we save it. Save your work often, so it is not lost.",
    ],
    art=[
        svg(room(), pc(paint(190, 119)), save_btn(250, 90, 1.3), ben(500), bg=LILAC, ground=FLOOR),
        svg(room(), pc(paint(190, 119)), ben(500), bg=LILAC, ground=FLOOR),
        svg(room(), pc(rect(0, 0, 190, 119, "#2f3342", INK, 0, 0)), text(520, 120, "Bye!", 30, "#c0392b"), ben(480), bg=LILAC, ground=FLOOR),
        svg(room(), pc(rect(0, 0, 190, 119, "#ffffff", INK, 0, 0)), text(250, 90, "Where is my rocket?", 28, "#c0392b"), ben(480), bg=LILAC, ground=FLOOR),
        svg(room(), pc(paint(190, 119)), save_btn(430, 250), folder(430, 110, "storage", .9), arrow(430, 220, 430, 170, "#3aa55c"), ben(460), ruiz(560), bg=LILAC, ground=FLOOR),
        svg(room(), pc(paint(190, 119) + rect(10, 92, 170, 22, "#ffffff", INK, 2, 4) + text(95, 108, "Ben's Rocket", 15, INK, weight=700)),
            save_btn(450, 150, 1.3), ben(560), bg=LILAC, ground=FLOOR),
        svg(room(), pc(paint(190, 119)), folder(470, 150, "Ben's Rocket", .9), check_mark(540, 140), ben(600), bg=LILAC, ground=FLOOR),
        svg(folder(150, 160, "Ben's Rocket"), folder(330, 160, "My Story"), folder(510, 160, "Cat Song"), save_btn(330, 360, 1.4), bg=LILAC),
    ],
    comprehension=[
        Q("What did Ben draw on the computer?", "a rocket", "a horse", "a flower", 1, LOOK(1),
          "Ben drew a rocket with red fins and a yellow flame."),
        Q("What did Ben forget to do?", "save his work", "eat his lunch", "clean his desk", 2, LOOK(2),
          "Ben shut the computer off fast and forgot to save his work."),
        Q("Why was the first rocket gone?", "Ben did not save it", "a friend took it home", "the rocket flew away", 3, LOOK(3),
          "The rocket was gone because Ben did not save it, so the computer did not remember it."),
        Q("What name did Ben give his file?", "Ben's Rocket", "Yellow Flame", "Red Fins Story", 5, LOOK(5),
          "Ben gave the file a name, Ben's Rocket."),
        Q("What is the big idea of this story?", "Save your work so the computer remembers it", "Rockets are the best thing to draw at school", "Turn the computer off as fast as you can", 7, LAST,
          "A computer can remember data when we save it, so save your work often."),
    ],
    grammar=[
        Q("‘He ___ to save his work.’", "forgot", "forget", "forgets", 2, "This happened in the past.",
          "Forgot is the past form of forget.",
          T("Some words change to tell about the past, like <b>forget</b> and <b>forgot</b>.", "有些词变成过去式时会变样子，比如 <b>forget</b> 忘记，过去式是 <b>forgot</b>。")),
        Q("‘Ben ___ his file.’", "opened", "open", "opening", 6, "Ben did this the next day, in the past.",
          "Opened tells us Ben did it in the past, the next day.",
          T("Add <b>ed</b> to tell about the past, like <b>open</b> and <b>opened</b>.", "加上 <b>-ed</b> 表示过去发生的事，比如 <b>open</b> 打开，过去式是 <b>opened</b>。")),
        Q("‘He ___ the file a name.’", "gave", "give", "gives", 5, "Ben did this in the past.",
          "Gave is the past form of give, so Ben gave the file a name.",
          T("<b>Give</b> changes to <b>gave</b> when we tell about the past.", "<b>give</b> 给，说过去的事要变成 <b>gave</b>。")),
    ],
    vocabulary=[
        Q("What does save mean on a computer?", "keep your work so it is there later", "turn the computer off very fast", "draw a picture of a rocket with red fins", 4, LOOK(4),
          "To save means to keep your work in storage, so it is there later."),
        Q("What is a file?", "saved work with a name", "a pencil you can draw with", "a button on the wall", 5, LOOK(5),
          "A file is saved work with a name, like Ben's Rocket."),
        Q("What does lost mean on page 7?", "gone and cannot be found", "fast and full of fun", "big and very bright and shiny", 7, LAST,
          "Lost means gone, so save your work often and it is not lost."),
    ],
)


# ---------------------------------------------------------------- 4  Unit 6: AI
def cat(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + '<ellipse cx="0" cy="20" rx="34" ry="24" fill="#f0a35e" stroke="%s" stroke-width="2.5"/>' % INK
            + circle(0, -14, 22, "#f0a35e", INK, 2.5) + poly([(-18, -26), (-14, -46), (-4, -32)], "#f0a35e", INK, 2) + poly([(18, -26), (14, -46), (4, -32)], "#f0a35e", INK, 2)
            + circle(-8, -16, 3, INK, INK, 1) + circle(8, -16, 3, INK, INK, 1) + "</g>")


def fluffy_dog(x, y, s=1.0):
    fur = "".join(circle(dx, dy, 14, "#ffffff", INK, 2) for dx, dy in [(-24, 10), (-8, 2), (10, 4), (24, 12), (-14, 24), (6, 24), (22, 26)])
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + fur + circle(-34, -10, 18, "#ffffff", INK, 2.5)
            + '<ellipse cx="-46" cy="-6" rx="7" ry="13" fill="#e8e0d0" stroke="%s" stroke-width="2"/>' % INK
            + circle(-40, -14, 3, INK, INK, 1) + circle(-50, -4, 4, INK, INK, 1) + rect(-22, 34, 8, 16, "#ffffff", INK, 2, 3) + rect(14, 34, 8, 16, "#ffffff", INK, 2, 3) + "</g>")


def muffin(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + '<path d="M-26,0 l6,34 l40,0 l6,-34z" fill="#d99a5e" stroke="%s" stroke-width="2.5"/>' % INK
            + '<path d="M-32,2 q0,-34 32,-34 q32,0 32,34z" fill="#c98d5c" stroke="%s" stroke-width="2.5"/>' % INK
            + circle(-12, -12, 4, "#5a3a1e", "#5a3a1e", 1) + circle(10, -16, 4, "#5a3a1e", "#5a3a1e", 1) + circle(2, -4, 4, "#5a3a1e", "#5a3a1e", 1) + "</g>")


def ai_tablet(x, y, inner, said, ok=None):
    s = tablet(x, y, 220, 160, inner=rect(0, 0, 196, 136, "#ffffff", INK, 0, 0) + inner) + rect(x - 90, y + 90, 180, 44, "#fff6d8", INK, 2.5, 10) + text(x, y + 121, said, 24, INK)
    if ok is True:
        s += check_mark(x + 130, y + 110)
    if ok is False:
        s += cross(x + 130, y + 110)
    return s


kai = lambda x=560: person(x, "#f4b942", "#2c2933", False, "#c98d5c")
mom = lambda x=640: grown(x, "#3aa06a", "#2c2933", True, "#c98d5c")
BOOKS["oops-ai-can-make-mistakes"] = dict(
    title="Oops! AI Can Make Mistakes", subtitle="Always Check What AI Says", after="byte-meets-ai", unit=6,
    focus=["AI", "examples", "guess", "wrong", "check", "mistakes", "helpful"],
    pages=[
        "Kai has an app that uses AI. The AI can look at a picture and name what it sees.",
        "Kai showed the app a photo of his cat. ‘Cat,’ said the app. It was right!",
        "Then Kai showed it a fluffy white dog. ‘Sheep,’ said the app. Oops!",
        "AI learns from lots of examples. If it has not seen enough, it can guess wrong.",
        "Kai showed the app a muffin with brown spots. ‘Puppy,’ it said. Kai laughed.",
        "Kai told his mom. ‘AI is helpful, but it is not always right,’ she said.",
        "AI can make mistakes. Use your own brain, check what AI says, and ask a grown-up.",
    ],
    art=[
        svg(ai_tablet(250, 160, fluffy_dog(105, 70, 1.1), "Sheep?", False), kai(560), bg=GREEN),
        svg(ai_tablet(250, 160, text(98, 60, "AI", 50, "#5b3fc4") + text(98, 105, "What do I see?", 18, INK), "Hello!"), kai(520), bg=GREEN),
        svg(ai_tablet(250, 160, cat(98, 70, 1.2), "Cat", True), cat(470, 400, 1.2), kai(600), bg=GREEN),
        svg(ai_tablet(250, 160, fluffy_dog(105, 70, 1.1), "Sheep", False), fluffy_dog(480, 390, 1.1), kai(620), bg=GREEN),
        svg(row(4, 90, 110, 90, lambda x, y: cat(x, y, .7)) + row(4, 90, 220, 90, lambda x, y: fluffy_dog(x, y, .6)),
            text(240, 310, "lots of examples", 28, "#5b3fc4"), robot(560, 330, s=1.2), bg=LILAC),
        svg(ai_tablet(250, 160, muffin(98, 60, 1.3), "Puppy", False), text(520, 140, "Ha ha!", 30, "#c0392b"), kai(560), bg=CREAM),
        svg(room(), ai_tablet(220, 160, muffin(98, 60, 1.3), "Puppy", False), kai(470), mom(570), bg=CREAM, ground=FLOOR),
        svg(ai_tablet(220, 160, fluffy_dog(105, 70, 1.1), "Sheep", False), text(530, 150, "Check it!", 34, "#2e7d32"), kai(500), mom(600), bg=GREEN),
    ],
    comprehension=[
        Q("What can Kai's AI app do?", "name what it sees in a picture", "cook a big muffin for Kai", "walk Kai's fluffy white dog", 1, LOOK(1),
          "The AI can look at a picture and name what it sees."),
        Q("What did the app say about the cat?", "Cat", "Sheep", "Puppy", 2, LOOK(2),
          "The app said Cat, and it was right."),
        Q("What did the app call the fluffy white dog?", "a sheep", "a cat", "a cow", 3, LOOK(3),
          "The app said Sheep, but it was a fluffy white dog."),
        Q("Why can AI guess wrong?", "it has not seen enough examples", "it is too tired from playing all day", "it does not like dogs", 4, LOOK(4),
          "AI learns from examples, and if it has not seen enough, it can guess wrong."),
        Q("What is the big idea of this story?", "AI can make mistakes, so check what it says", "AI is always right about every picture", "Muffins and puppies look just the same in photos", 7, LAST,
          "AI can make mistakes, so use your own brain and check what AI says."),
    ],
    grammar=[
        Q("‘AI is helpful, ___ it is not always right.’", "but", "until", "since", 6, "The second part is different from the first part.",
          "But joins two ideas that are different, helpful and not always right.",
          T("Use <b>but</b> to join two ideas that are different, like helpful <b>but</b> not always right.", "<b>but</b> 但是，用来连接两个意思相反的部分，比如 helpful <b>but</b> not always right，有用，但不总是对的。")),
        Q("‘If it has not seen enough, it ___ guess wrong.’", "can", "cans", "canned", 4, "This word tells what might happen.",
          "Can tells us something might happen, so AI might guess wrong.",
          T("<b>Can</b> tells what might happen, like it <b>can</b> guess wrong.", "<b>can</b> 表示可能会发生，比如 it <b>can</b> guess wrong，它可能会猜错。")),
        Q("‘Kai ___ the app a muffin.’", "showed", "show", "showing", 5, "Kai did this in the past.",
          "Showed tells us Kai did it in the past.",
          T("Add <b>ed</b> to tell about the past, like <b>show</b> and <b>showed</b>.", "加上 <b>-ed</b> 表示过去发生的事，比如 <b>show</b> 给人看，过去式是 <b>showed</b>。")),
    ],
    vocabulary=[
        Q("What does guess mean?", "say what you think it might be", "run very fast to the park", "eat a muffin with lots of brown spots", 4, LOOK(4),
          "To guess means to say what you think it might be, even if you are not sure."),
        Q("What does wrong mean?", "not right", "very soft", "much too small", 4, LOOK(4),
          "Wrong means not right, so AI can guess wrong if it has not seen enough examples."),
        Q("What does check mean on page 7?", "look again to be sure", "jump up and down", "draw a big picture of it", 7, LAST,
          "To check means to look again to be sure something is right."),
    ],
)


# ---------------------------------------------------------------- 5  Unit 7: Computers and Society
def timer(x, y, s=1.0, ring_=False):
    g = ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + circle(0, 0, 40, "#f26b5b", INK, 3) + circle(0, 0, 30, "#ffffff", INK, 2)
         + line(0, 0, 0, -20, INK, 4) + line(0, 0, 14, 6, INK, 4) + rect(-8, -52, 16, 12, INK, INK, 1, 3))
    if ring_:
        g += line(-56, -30, -70, -40, "#c0392b", 5) + line(56, -30, 70, -40, "#c0392b", 5) + line(-60, 0, -76, 0, "#c0392b", 5) + line(60, 0, 76, 0, "#c0392b", 5)
    return g + "</g>"


def ball(x, y):
    return circle(x, y, 22, "#4a90d9", INK, 2.5) + line(x - 22, y, x + 22, y, "#ffffff", 3)


def flowers(x, y):
    return "".join(line(x + i * 40, y, x + i * 40, y - 40, "#3aa55c", 4) + circle(x + i * 40, y - 46, 12, c, INK, 2) for i, c in enumerate(["#f26b5b", "#ffd23f", "#e65a7a"]))


nora = lambda x=480: person(x, "#9a6ad0", "#8a4a1e", True)
dad = lambda x=600: grown(x, "#4f8a8b")
game = lambda: rect(0, 0, 176, 116, "#9fd3ef", INK, 0, 0) + circle(60, 60, 18, "#ffd23f", INK, 2) + rect(100, 70, 50, 30, "#3aa55c", INK, 2, 4)
BOOKS["time-for-a-screen-break"] = dict(
    title="Time for a Screen Break", subtitle="Healthy Habits with Technology", after="say-who-made-it", unit=7,
    focus=["screen", "break", "timer", "tired", "move", "rest", "body"],
    pages=[
        "Nora loves her tablet. She plays games, reads stories, and makes music on it.",
        "One day, Nora played for a long time. Her eyes felt tired, and her neck hurt.",
        "‘Time for a screen break,’ said Dad. ‘Your body needs to move.’",
        "Nora set a timer. When the timer rang, she put the tablet down.",
        "Nora jumped rope, played ball, and helped Dad water the garden.",
        "Later, Nora used her tablet again. Now her eyes felt fresh, and she felt happy.",
        "Screens are fun, but our bodies need breaks. Move, play, and rest your eyes.",
    ],
    art=[
        svg(tablet(230, 200, 200, 140, inner=game()), timer(450, 160), nora(560), bg=PINK),
        svg(room(), tablet(260, 200, 200, 140, inner=game()), nora(480), bg=PINK, ground=FLOOR),
        svg(room(), tablet(260, 200, 200, 140, inner=game()), text(480, 120, "tired", 30, "#c0392b"), nora(480), bg=PINK, ground=FLOOR),
        svg(room(), tablet(220, 230, 200, 140, inner=game()), nora(440), dad(560), text(400, 80, "Time for a break!", 30, "#c0392b"), bg=PINK, ground=FLOOR),
        svg(room(), timer(260, 170, 1.4, True), rect(200, 330, 160, 20, "#2f3342", INK, 3, 6), nora(500), bg=PINK, ground=FLOOR),
        svg(sun(620, 70), tree(100, 380), ball(300, 400), flowers(380, 420), nora(240), dad(520),
            '<path d="M200,330 q40,110 80,0" fill="none" stroke="#c0392b" stroke-width="4"/>', bg=GREEN),
        svg(room(), tablet(260, 200, 200, 140, inner=game()), nora(480), text(480, 100, "fresh!", 30, "#2e7d32"), bg=PINK, ground=FLOOR),
        svg(tablet(160, 170, 180, 125, inner=rect(0, 0, 156, 101, "#9fd3ef", INK, 0, 0)), text(160, 300, "play", 26, INK),
            ball(350, 180), text(350, 300, "move", 26, INK), timer(530, 180), text(530, 300, "rest", 26, INK), bg=GREEN),
    ],
    comprehension=[
        Q("What does Nora do on her tablet?", "plays games, reads, and makes music", "cooks dinner and cleans her room", "rides a bike and swims in a pool", 1, LOOK(1),
          "Nora plays games, reads stories, and makes music on her tablet."),
        Q("How did Nora feel after a long time on the tablet?", "her eyes felt tired", "her feet felt cold", "her hands felt sticky", 2, LOOK(2),
          "Nora played for a long time, and her eyes felt tired."),
        Q("What did Dad say her body needs?", "to move", "more games", "a new tablet", 3, LOOK(3),
          "Dad said, your body needs to move."),
        Q("What did Nora do when the timer rang?", "put the tablet down", "played one more game", "set a new password", 4, LOOK(4),
          "When the timer rang, she put the tablet down."),
        Q("What is the big idea of this story?", "Screens are fun, but our bodies need breaks", "Tablets are bad, so never use them", "You should play games all day long", 7, LAST,
          "Screens are fun, but our bodies need breaks to move, play, and rest."),
    ],
    grammar=[
        Q("‘Nora jumped rope, played ball, ___ helped Dad.’", "and", "but", "or", 5, "This word joins the last thing in a list.",
          "And joins the last thing in a list of things Nora did.",
          T("Use <b>and</b> before the last thing in a list, like jumped, played, <b>and</b> helped.", "列举几件事时，在最后一件前面用 <b>and</b>，比如 jumped, played, <b>and</b> helped。")),
        Q("‘When the timer rang, she put the tablet ___.’", "down", "from", "onto", 4, "Nora stopped using the tablet.",
          "Put the tablet down means Nora stopped using it and set it aside.",
          T("<b>Put down</b> means set something aside, like she <b>put</b> the tablet <b>down</b>.", "<b>put down</b> 放下，比如 she <b>put</b> the tablet <b>down</b>，她把平板电脑放下了。")),
        Q("‘Nora ___ rope.’", "jumped", "jump", "jumping", 5, "Nora did this in the past.",
          "Jumped tells us Nora did it in the past.",
          T("Add <b>ed</b> to tell about the past, like <b>jump</b> and <b>jumped</b>.", "加上 <b>-ed</b> 表示过去发生的事，比如 <b>jump</b> 跳，过去式是 <b>jumped</b>。")),
    ],
    vocabulary=[
        Q("What is a screen break?", "a time to stop using a screen", "a crack in the tablet glass", "a game you play on a big screen at home", 3, LOOK(3),
          "A screen break is a time to stop using a screen and let your body move."),
        Q("What is a timer?", "a clock that rings when time is up", "a ball you can kick very far", "a song you sing with Dad in the garden", 4, LOOK(4),
          "A timer rings when the time is up, so Nora knew when to stop."),
        Q("What does tired mean?", "needing rest", "very hungry", "full of fun and games", 2, LOOK(2),
          "Tired means needing rest, like Nora's eyes after a long time on the tablet."),
    ],
)
