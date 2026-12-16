"""Kindergarten Computer Science, batch 1: two books so every K unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_k_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row
from cs_art import tablet, laptop, monitor, router, waves, wire, phone, envelope, house, desk, sun, tree, INK

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "my-secret-code-word"
GRADE, BAND, MINUTES = "Kindergarten", "Early Reader", "6 min"
BOOKS = {}

CREAM, BLUE, GREEN, PINK, SAND = "#fdf3e1", "#e6f2fb", "#eef8de", "#fbe9f0", "#f7efe2"
FLOOR = "#e8d8bf"


def tv(x, y):
    return rect(x - 80, y - 110, 160, 100, "#2f3342", INK, 3, 8) + rect(x - 70, y - 100, 140, 80, "#9fd3ef", INK, 2, 4) + rect(x - 50, y - 10, 100, 40, "#c99a64", INK, 3, 5)


def video(w, h):
    """a little play-a-video picture for a screen w x h"""
    return rect(0, 0, w, h, "#9fd3ef", INK, 0, 0) + poly([(w // 2 - 12, h // 2 - 16), (w // 2 - 12, h // 2 + 16), (w // 2 + 16, h // 2)], "#ffffff", INK, 2.5)


def plug(x, y):
    return rect(x - 12, y - 40, 24, 70, "#ffffff", INK, 3, 5) + circle(x, y - 18, 3, INK, INK, 1) + circle(x, y + 2, 3, INK, INK, 1)


def bars_sig(x, y, n, on="#3aa55c"):
    """a signal meter: n of 4 bars lit"""
    return "".join(rect(x + i * 18, y - 14 - i * 12, 12, 14 + i * 12, on if i < n else "#ffffff", INK, 2, 2) for i in range(4))


# ---------------------------------------------------------------- 1  Unit 2: Networks
room = lambda: rect(-90, 380, 880, 160, FLOOR, FLOOR, 0, 0)
desk_pc = lambda: desk(170, 330, 260) + monitor(170, 290, inner=video(150, 92))
cable = lambda: wire([(170, 330), (170, 360), (40, 360), (40, 300)], "#3d4254", 7) + plug(40, 300)
BOOKS["wires-and-wi-fi"] = dict(
    title="Wires and Wi-Fi", subtitle="How Our Devices Connect", after="a-message-travels-far", unit=2,
    focus=["wire", "cable", "Wi-Fi", "signal", "router", "connect", "weak"],
    pages=[
        "Mia's family has a computer, a tablet, and a TV. They all connect to the internet.",
        "The computer connects with a wire. The wire is a long cable that plugs into the wall.",
        "Mia's tablet has no wire. It connects with Wi-Fi, a signal you cannot see.",
        "The Wi-Fi comes from a little box called a router. It sends the signal through the air.",
        "Mia took her tablet far out to the yard. Far from the router, the signal got weak.",
        "Mia walked back inside, closer to the router. Now her video played again!",
        "Mia learned that devices connect with a wire or with Wi-Fi. Both help them share information.",
    ],
    art=[
        svg(room(), router(360, 250), waves(360, 196, 3), tablet(560, 330, inner=video(126, 81)), kid(470, 400, "#e65a7a", s=1.4, long_hair=True),
            desk_pc(), cable(), bg=BLUE, ground=FLOOR),
        svg(room(), desk_pc(), tablet(330, 250, inner=video(126, 81)), tv(540, 340), kid(380, 400, "#e65a7a", s=1.4, long_hair=True), bg=BLUE, ground=FLOOR),
        svg(room(), desk_pc(), cable(), wire([(170, 330), (170, 360), (40, 360)], "#f26b5b", 9), text(420, 120, "a wire", 34, "#c0392b"),
            kid(330, 400, "#e65a7a", s=1.4, long_hair=True), bg=BLUE, ground=FLOOR),
        svg(room(), router(170, 280), waves(170, 226, 3), tablet(470, 270, inner=video(126, 81)), waves(470, 200, 3, "#3aa55c"),
            kid(560, 400, "#e65a7a", s=1.4, long_hair=True), text(470, 90, "no wire!", 32, "#c0392b"), bg=BLUE, ground=FLOOR),
        svg(room(), router(300, 300), waves(300, 246, 3), waves(300, 210, 4), text(300, 90, "router", 34, "#c0392b"),
            kid(520, 400, "#e65a7a", s=1.4, long_hair=True), bg=BLUE, ground=FLOOR),
        svg(house(120, 400, 1.1), router(120, 330, .5), tree(600, 380), sun(620, 80),
            tablet(400, 270, inner=rect(0, 0, 126, 81, "#d0d5df", INK, 0, 0) + text(63, 50, "weak", 24, "#c0392b")),
            bars_sig(450, 170, 1), kid(480, 400, "#e65a7a", s=1.4, long_hair=True), bg=GREEN),
        svg(room(), router(170, 280), waves(170, 226, 3), tablet(400, 260, inner=video(126, 81)), bars_sig(450, 160, 4),
            kid(470, 400, "#e65a7a", s=1.4, long_hair=True), bg=BLUE, ground=FLOOR),
        svg(room(), desk_pc(), cable(), router(400, 230), waves(400, 176, 3), tablet(560, 320, inner=video(126, 81)),
            text(170, 120, "wire", 30, "#c0392b"), text(560, 200, "Wi-Fi", 30, "#2e7d32"), kid(450, 400, "#e65a7a", s=1.4, long_hair=True), bg=BLUE, ground=FLOOR),
    ],
    comprehension=[
        Q("What does Mia's family have?", "a computer, a tablet, and a TV", "a radio, a clock, and a lamp", "a phone, a bike, and a car", 1, LOOK(1),
          "Mia's family has a computer, a tablet, and a TV."),
        Q("How does the computer connect?", "with a wire", "with a loud song", "with a key", 2, LOOK(2),
          "The computer connects with a wire, a long cable that plugs into the wall."),
        Q("What sends the Wi-Fi signal?", "a box called a router", "a lamp on the desk", "a big book in the room", 4, LOOK(4),
          "The Wi-Fi comes from a little box called a router."),
        Q("Why did the signal get weak?", "Mia was far from the router", "the tablet was too heavy to hold", "Mia talked too loudly", 5, LOOK(5),
          "Far from the router, the signal got weak."),
        Q("What is the big idea of this story?", "Devices connect with a wire or with Wi-Fi", "Tablets work best far out in the yard", "Only a TV can ever connect to the internet", 7, LAST,
          "Devices connect with a wire or with Wi-Fi, and both help them share information."),
    ],
    grammar=[
        Q("‘Mia walked back inside, ___ to the router.’", "closer", "close", "closest", 6, "This word compares two places.",
          "Closer means nearer than before, so Mia was nearer to the router.",
          T("Add <b>er</b> to compare two things, like <b>close</b> and <b>closer</b>.", "在词尾加 <b>-er</b> 可以比较两样东西，比如 <b>close</b> 近，<b>closer</b> 更近。")),
        Q("‘Mia's tablet ___ no wire.’", "has", "have", "having", 3, "One tablet, so use the word for one thing.",
          "We say the tablet has, because it is one thing.",
          T("For one thing, use <b>has</b>, like the tablet <b>has</b> no wire.", "说一样东西的时候用 <b>has</b>，比如 the tablet <b>has</b> no wire，平板电脑没有线。")),
        Q("‘It sends the signal ___ the air.’", "through", "under", "behind", 4, "Wi-Fi travels in the air all around us.",
          "Through means from one side to the other, so the signal goes across the air.",
          T("<b>Through</b> means going from one side to the other, like <b>through</b> the air.", "<b>through</b> 表示从一边穿到另一边，比如 <b>through</b> the air，穿过空气。")),
    ],
    vocabulary=[
        Q("What is a cable?", "a long wire that plugs in", "a small book for little kids", "a box that makes music", 2, LOOK(2),
          "A cable is a long wire that plugs into the wall."),
        Q("What does weak mean on page 5?", "not strong", "very loud", "much too fast", 5, LOOK(5),
          "Weak means not strong, so the signal was not strong far from the router."),
        Q("What is a router?", "a box that sends Wi-Fi", "a fun game for the tablet", "a wire in the yard", 4, LOOK(4),
          "A router is a little box that sends the Wi-Fi signal through the air."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 7: Computers and Society
def photo(x, y, inner, label):
    return rect(x - 110, y - 90, 220, 180, "#fffdf6", INK, 3, 6) + '<g transform="translate(%d,%d)">%s</g>' % (x - 95, y - 75, inner) + text(x, y + 120, label, 28, "#c0392b")


def paper_letter():
    return rect(30, 10, 130, 130, "#ffffff", INK, 2, 3) + "".join(line(45, 35 + i * 20, 145, 35 + i * 20, "#9aa3b5", 3) for i in range(5)) + envelope(150, 120, .8)


def chat():
    return phone(95, 75, inner=rect(4, 10, 40, 16, "#bfe3ff", INK, 1.5, 6) + rect(10, 34, 36, 16, "#c8f0c8", INK, 1.5, 6) + rect(4, 58, 40, 16, "#bfe3ff", INK, 1.5, 6))


def books_stack():
    return "".join(rect(30 + i * 6, 110 - i * 30, 130, 28, c, INK, 2.5, 3) for i, c in enumerate(["#d9534f", "#4a90d9", "#3aa55c", "#f4b942"]))


def search_screen():
    return laptop(95, 120, inner=rect(14, 14, 120, 20, "#ffffff", INK, 2, 8) + rect(14, 46, 120, 8, "#9aa3b5", "#9aa3b5", 0, 2) + rect(14, 62, 90, 8, "#9aa3b5", "#9aa3b5", 0, 2), w=170)


def radio():
    return (rect(20, 40, 150, 100, "#c99a64", INK, 3, 14) + circle(65, 90, 30, "#8a5a2b", INK, 3) + rect(110, 62, 44, 14, "#fff6d8", INK, 2, 3)
            + circle(120, 110, 8, "#fff6d8", INK, 2) + circle(145, 110, 8, "#fff6d8", INK, 2) + line(140, 40, 165, 0, INK, 4))


def note(x, y):
    return circle(x, y, 9, INK, INK, 1) + line(x + 8, y, x + 8, y - 34, INK, 4) + line(x + 8, y - 34, x + 22, y - 26, INK, 4)


def music_tablet():
    return tablet(95, 75, 170, 115, inner=note(60, 60) + note(95, 50) + rect(15, 70, 116, 8, "#4a90d9", INK, 1.5, 3))


grandpa = lambda x=560: kid(x, 370, "#7a6ab0", "#d8d8d8", "#e0a878", 1.9, "#5a4a3a")
leo = lambda x=470: kid(x, 400, "#3aa06a", s=1.4)
then_now = lambda a, b: photo(170, 210, a, "long ago") + photo(470, 210, b, "now")
BOOKS["then-and-now-tools-that-help-us"] = dict(
    title="Then and Now", subtitle="Tools That Help Us", after="my-idea-my-credit", unit=7,
    focus=["long", "ago", "letter", "message", "search", "radio", "technology", "change"],
    pages=[
        "Grandpa showed Leo an old photo. ‘When I was little, we did many things in a different way.’",
        "Long ago, people wrote a letter on paper. A letter took many days to arrive.",
        "Now, people can send a message on a phone. It arrives in a few seconds.",
        "Long ago, Grandpa found facts in big books. Now, Leo can search for facts on a computer.",
        "Long ago, families listened to music on a radio. Now, Leo plays songs on a tablet.",
        "Some things stay the same. Leo and Grandpa still love to read a paper book together.",
        "Leo learned that tools change over time. New technology helps people do many things faster.",
    ],
    art=[
        svg(then_now(paper_letter(), chat()), leo(600), grandpa(660), bg=SAND),
        svg(rect(170, 120, 240, 180, "#fffdf6", INK, 3, 6), rect(230, 140, 120, 90, "#d8d0c0", INK, 2, 3),
            text(290, 270, "Grandpa long ago", 22, INK, weight=700), leo(470), grandpa(560), bg=SAND),
        svg('<g transform="translate(90,140)">' + paper_letter() + "</g>", envelope(380, 220, 1.4), text(380, 330, "many days", 30, "#c0392b"), house(560, 400, .9), kid(200, 400, "#f4b942", s=1.4), bg=CREAM),
        svg(phone(250, 230, inner=rect(6, 10, 40, 16, "#bfe3ff", INK, 1.5, 6) + rect(10, 34, 36, 16, "#c8f0c8", INK, 1.5, 6), s=1.4),
            text(430, 200, "a few seconds", 30, "#2e7d32"), phone(560, 300, s=1.0), leo(400), bg=BLUE),
        svg(then_now(books_stack(), search_screen()), leo(620), bg=SAND),
        svg(then_now(radio(), music_tablet()), leo(620), bg=SAND),
        svg(rect(-90, 380, 880, 160, "#c9b38f", "#c9b38f", 0, 0), rect(140, 250, 420, 150, "#d9534f", INK, 3, 30), leo(290), grandpa(420),
            poly([(300, 330), (355, 318), (410, 330), (410, 380), (355, 368), (300, 380)], "#ffffff", INK, 3) + line(355, 318, 355, 368, INK, 3),
            text(355, 120, "a paper book", 30, "#c0392b"), bg=CREAM, ground="#c9b38f"),
        svg(then_now(paper_letter(), chat()), text(320, 380, "tools change over time", 30, "#5b3fc4"), leo(610), grandpa(670), bg=SAND),
    ],
    comprehension=[
        Q("What did Grandpa show Leo?", "an old photo", "a new phone", "a big map", 1, LOOK(1),
          "Grandpa showed Leo an old photo."),
        Q("How long did a paper letter take to arrive?", "many days", "one second", "one minute", 2, LOOK(2),
          "A letter took many days to arrive."),
        Q("Where can Leo search for facts now?", "on a computer", "on a radio", "on a letter", 4, LOOK(4),
          "Now, Leo can search for facts on a computer."),
        Q("What did families listen to music on long ago?", "a radio", "a tablet", "a phone", 5, LOOK(5),
          "Long ago, families listened to music on a radio."),
        Q("What is the big idea of this story?", "Tools change and help us do things faster", "Old photos are always better than new ones", "Paper books are not used by anyone now", 7, LAST,
          "Tools change over time, and new technology helps people do many things faster."),
    ],
    grammar=[
        Q("‘Long ago, people ___ a letter on paper.’", "wrote", "write", "writes", 2, "Long ago tells you it happened in the past.",
          "Wrote is the past form of write, and long ago is in the past.",
          T("Use the past form for long ago, like <b>write</b> and <b>wrote</b>.", "说很久以前的事要用过去式，比如 <b>write</b> 写，过去式是 <b>wrote</b>。")),
        Q("‘Long ago, families ___ to music on a radio.’", "listened", "listen", "listens", 5, "Add the ending that tells about the past.",
          "Listened tells about the past, so it fits with long ago.",
          T("Many words add <b>ed</b> for the past, like <b>listen</b> and <b>listened</b>.", "很多词加上 <b>-ed</b> 就变成过去式，比如 <b>listen</b> 听，<b>listened</b> 听过了。")),
        Q("‘Now, Leo ___ songs on a tablet.’", "plays", "played", "playing", 5, "Now tells you it is happening these days.",
          "Plays tells about now, because Leo does it these days.",
          T("For now, use words like <b>plays</b>, and for long ago, use <b>played</b>.", "说现在的事用 <b>plays</b>，说以前的事用 <b>played</b>。")),
    ],
    vocabulary=[
        Q("What does long ago mean?", "a time many years back", "a time later on today", "a very long road", 2, LOOK(2),
          "Long ago means a time many years back, when people wrote letters on paper."),
        Q("What does search mean on page 4?", "look for something", "sing a happy song", "go to sleep at night", 4, LOOK(4),
          "To search means to look for something, like facts on a computer."),
        Q("What is technology?", "tools that help people do things", "a kind of tasty fruit", "a game you play outside with friends", 7, LAST,
          "Technology means new tools that help people do many things faster."),
    ],
)
