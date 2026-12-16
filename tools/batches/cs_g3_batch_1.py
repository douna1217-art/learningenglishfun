"""Grade 3 Computer Science, batch 1: six books so every Grade 3 unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_g3_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, text, circle, rect, poly, line, row
from cs_art import (tablet, laptop, monitor, phone, router, waves, wire, envelope, house, desk, sun, tree, robot, check_mark, cross, arrow,
                    server, cloud, bubble, magnifier, gear, INK)

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "machine-learning-learning-from-examples"
GRADE, BAND, MINUTES = "Grade 3", "Growing Reader", "9 min"
BOOKS = {}

CREAM, BLUE, GREEN, PINK, LILAC, SAND = "#fdf3e1", "#e6f2fb", "#eef8de", "#fbe9f0", "#efeafb", "#f7efe2"
FLOOR = "#e8d8bf"
room = lambda c=FLOOR: rect(-90, 380, 880, 160, c, c, 0, 0)


def person(x, shirt, hair="#5b3a1e", long_hair=False, skin="#f6c99a"):
    return kid(x, 400, shirt, hair, skin, 1.4, long_hair=long_hair)


def grown(x, shirt, hair="#2c2933", long_hair=False, skin="#e0a878"):
    return kid(x, 370, shirt, hair, skin, 1.9, "#5a4a3a", long_hair)


def screen_text(w, h, lines, bg="#ffffff", size=18, color=INK):
    return rect(0, 0, w, h, bg, INK, 0, 0) + "".join(text(w // 2, 34 + i * (size + 12), t, size, color, weight=700) for i, t in enumerate(lines))


# ---------------------------------------------------------------- 1  Unit 1: Computing Systems (troubleshooting)
def steps_card(x, y, items, done=0):
    s = rect(x, y, 300, 46 * len(items) + 30, "#ffffff", INK, 3, 10)
    for i, t in enumerate(items):
        s += rect(x + 16, y + 20 + i * 46, 26, 26, "#ffffff", INK, 2.5, 4) + text(x + 56, y + 40 + i * 46, t, 20, INK, "start", 700)
        if i < done:
            s += check_mark(x + 30, y + 34 + i * 46, .6)
    return s


def frozen(w, h):
    return rect(0, 0, w, h, "#bfe3ff", INK, 0, 0) + circle(w // 2, h // 2, 24, "none", "#4a90d9", 7) + rect(w // 2 - 6, h // 2 - 34, 12, 14, "#bfe3ff", "#bfe3ff", 0, 0)


def unplugged_speaker(x, y, plugged=True):
    s = rect(x - 24, y - 40, 48, 80, "#3d4254", INK, 3, 10) + circle(x, y - 12, 10, "#9aa3b5", INK, 2) + circle(x, y + 18, 14, "#9aa3b5", INK, 2)
    if plugged:
        s += wire([(x, y + 40), (x, y + 60), (x - 120, y + 60)], "#3d4254", 5)
    else:
        s += wire([(x, y + 40), (x, y + 60), (x + 60, y + 70)], "#3d4254", 5) + rect(x + 56, y + 62, 18, 16, "#ffffff", INK, 2, 3)
    return s


rosa = lambda x=520: person(x, "#e65a7a", "#2c2933", True, "#c98d5c")
tech = lambda x=620: grown(x, "#4a90d9", "#5b3a1e", False)
STEPS = ["Look and listen", "Check one thing", "Try one fix", "Test it again"]
BOOKS["when-the-computer-gets-stuck"] = dict(
    title="When the Computer Gets Stuck", subtitle="Simple Steps to Fix a Problem", after="robots-follow-instructions", unit=1,
    focus=["problem", "frozen", "troubleshooting", "cause", "cable", "restart", "tested", "solved"],
    pages=[
        "Rosa was making a slideshow when her computer stopped. The mouse would not move, and the screen was frozen.",
        "Rosa wanted to bang on the keys, but Mr. Ito, the tech helper, said, ‘Let's solve this problem step by step.’",
        "‘This is called troubleshooting,’ he said. ‘First, look and listen. Then check one thing at a time to find the cause.’",
        "They checked the mouse cable. It was plugged in. Next, they saw that the slideshow app was not answering at all.",
        "Mr. Ito showed Rosa how to save her work and restart the computer. A restart gives the computer a fresh start.",
        "After the restart, Rosa tested the mouse and the app. Everything worked! Then the speakers had no sound, so she checked the cable and found it unplugged.",
        "Troubleshooting means looking for the cause of a problem, trying one fix at a time, and testing again until it is solved.",
    ],
    art=[
        svg(steps_card(30, 80, STEPS, 4), desk(500, 330, 280), monitor(500, 290, inner=frozen(150, 92), w=170), rosa(620), bg=BLUE),
        svg(room(), desk(260, 330, 320), monitor(260, 290, inner=frozen(190, 119), w=210), text(260, 80, "frozen!", 34, "#c0392b"), rosa(500), bg=BLUE, ground=FLOOR),
        svg(room(), desk(220, 330, 300), monitor(220, 290, inner=frozen(170, 106), w=190), rosa(440), tech(560), text(400, 70, "Step by step!", 32, "#2e7d32"), bg=BLUE, ground=FLOOR),
        svg(steps_card(40, 80, STEPS, 0), magnifier(470, 170, 1.2), rosa(520), tech(620), bg=BLUE),
        svg(room(), desk(260, 330, 340), monitor(260, 290, inner=screen_text(190, 119, ["Slides", "not answering"], "#ffffff", 18, "#c0392b"), w=210),
            wire([(380, 330), (420, 320)], "#3d4254", 4) + rect(410, 306, 34, 22, "#e6e9f2", INK, 2.5, 10), check_mark(440, 270, .7),
            rosa(520), tech(620), bg=BLUE, ground=FLOOR),
        svg(room(), desk(260, 330, 320), monitor(260, 290, inner=screen_text(190, 119, ["Saving...", "Restarting"], "#bfe3ff"), w=210),
            circle(470, 160, 40, "none", "#3aa55c", 8), poly([(500, 120), (520, 150), (490, 150)], "#3aa55c", "#3aa55c", 2), rosa(520), tech(620), bg=BLUE, ground=FLOOR),
        svg(room(), desk(220, 330, 280), monitor(220, 290, inner=screen_text(170, 106, ["It works!"], "#c8f0c8", 22, "#2e7d32"), w=190),
            unplugged_speaker(420, 290, False), text(470, 200, "unplugged!", 26, "#c0392b"), rosa(600), bg=BLUE, ground=FLOOR),
        svg(steps_card(30, 80, STEPS, 4), text(530, 110, "solved!", 40, "#2e7d32"), rosa(520), tech(620), bg=BLUE),
    ],
    comprehension=[
        Q("What went wrong with Rosa's computer?", "the screen was frozen", "the screen was cracked", "the keys fell off", 1, LOOK(1),
          "The mouse would not move, and the screen was frozen."),
        Q("What does troubleshooting begin with?", "look and listen", "bang on the keys", "buy a new computer", 3, LOOK(3),
          "Mr. Ito said, first, look and listen."),
        Q("What did they find about the slideshow app?", "it was not answering at all", "it was saved in the wrong place", "it had too many pictures", 4, LOOK(4),
          "They saw that the slideshow app was not answering at all."),
        Q("Why did the speakers have no sound?", "the cable was unplugged", "the volume was too loud", "the app was too new", 6, LOOK(6),
          "She checked the cable and found it unplugged."),
        Q("What is the big idea of this story?", "Find the cause and try one fix at a time", "Bang on the keys when a computer is stuck", "Old computers can never be fixed again", 7, LAST,
          "Troubleshooting means looking for the cause, trying one fix at a time, and testing again."),
    ],
    grammar=[
        Q("‘Rosa ___ making a slideshow when her computer stopped.’", "was", "were", "be", 1, "Rosa is one person, and this was going on in the past.",
          "Was making tells us Rosa was in the middle of making it when the computer stopped.",
          T("Use <b>was</b> plus an <b>ing</b> word for something going on in the past, like Rosa <b>was making</b> a slideshow.", "<b>was</b> 加动词 <b>-ing</b> 形式，表示过去某个时候正在做的事，比如 Rosa <b>was making</b> a slideshow，罗莎当时正在做幻灯片。")),
        Q("‘Check one thing ___ a time.’", "at", "in", "by", 3, "This little word goes in the phrase one thing at a time.",
          "At a time means one by one, not all together.",
          T("<b>One at a time</b> means one by one, not all together.", "<b>one at a time</b> 一次一个，意思是一个一个来，不要一起来。")),
        Q("‘Rosa wanted to bang on the keys, ___ Mr. Ito said to solve it step by step.’", "but", "and", "so", 2, "The two parts show different ideas.",
          "But joins two different ideas, what Rosa wanted and what Mr. Ito said.",
          T("Use <b>but</b> to join two different ideas in one sentence.", "<b>but</b> 但是，用来把两个不同的意思连在一个句子里。")),
    ],
    vocabulary=[
        Q("What does frozen mean for a computer screen?", "stuck and not moving", "cold and covered in ice", "bright and full of color", 1, LOOK(1),
          "A frozen screen is stuck and does not move."),
        Q("What is a cause?", "the reason something happens", "a cable for the mouse", "a slideshow about cats", 3, LOOK(3),
          "A cause is the reason something happens, and troubleshooting helps you find it."),
        Q("What does restart mean?", "turn off and start again", "make a brand new slideshow", "throw away the old mouse", 5, LOOK(5),
          "A restart turns the computer off and starts it again, so it gets a fresh start."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 2: Networks (routers and addresses)
def addr_bar(x, y, w, t):
    return rect(x, y, w, 40, "#ffffff", INK, 3, 20) + text(x + 20, y + 27, t, 20, INK, "start", 700)


def ip_tag(x, y, t, c="#fff6d8"):
    return rect(x - 70, y - 18, 140, 36, c, INK, 2.5, 8) + text(x, y + 7, t, 18, INK)


def pkt(x, y, c="#f4b942"):
    return rect(x - 14, y - 14, 28, 28, c, INK, 2.5, 5)


omar = lambda x=560: person(x, "#3aa06a", "#2c2933", False, "#a8744a")
BOOKS["routers-and-web-addresses"] = dict(
    title="Routers and Web Addresses", subtitle="How Information Finds You", after="staying-safe-online", unit=2,
    focus=["web", "address", "server", "routers", "packets", "route", "number"],
    pages=[
        "Omar typed a web address into his tablet to visit a page about sharks. In a second, the shark page appeared.",
        "Every web page lives on a computer called a server. The web address is like the name of the place where the page lives.",
        "Every device on the internet also has its own number, called an IP address. It works like a home address for a house.",
        "Omar's tablet sent a request to the server. The request said, ‘Please send the shark page to this number.’",
        "The server broke the page into small packets. Each packet carried Omar's IP address, so it knew where to go.",
        "Routers along the way read each address and sent each packet on the best route, like crossing guards pointing the way.",
        "When all the packets arrived, Omar's tablet put them back in order. Addresses and routers help information find you.",
    ],
    art=[
        svg(tablet(140, 260, 200, 150, inner=screen_text(176, 126, ["Sharks!"], "#bfe3ff", 22)), wire([(250, 260), (350, 200), (460, 260), (560, 200)], "#4a90d9", 6),
            router(350, 215, .55), router(460, 275, .55), server(620, 300), bg=BLUE),
        svg(room(), addr_bar(60, 90, 420, "www.sharkfacts.org"), tablet(260, 270, 220, 150, inner=screen_text(196, 126, ["Shark facts", "loading..."], "#bfe3ff")),
            omar(560), bg=BLUE, ground=FLOOR),
        svg(server(200, 380, 220), text(200, 110, "server", 32, "#c0392b"), addr_bar(330, 200, 320, "www.sharkfacts.org"), bg=BLUE),
        svg(house(180, 330), ip_tag(180, 380, "12 Oak Street"), tablet(470, 250, 180, 130), ip_tag(470, 380, "10.0.0.7"), text(330, 80, "every device has a number", 28, "#5b3fc4"), bg=GREEN),
        svg(tablet(130, 260, 160, 120), ip_tag(130, 360, "10.0.0.7"), arrow(220, 240, 470, 240, "#3aa55c"), bubble(220, 120, 260, 60, "Send the shark page!", 20),
            server(580, 340), bg=BLUE),
        svg(server(120, 340), arrow(170, 260, 250, 260, "#4a90d9"), row(4, 300, 260, 60, lambda x, y: pkt(x, y)), text(390, 200, "packets", 30, "#c0392b"),
            ip_tag(390, 320, "to 10.0.0.7"), bg=BLUE),
        svg(wire([(40, 300), (200, 160), (360, 300), (520, 160), (680, 300)], "#4a90d9", 6),
            router(200, 175, .7), router(360, 315, .7), router(520, 175, .7), pkt(120, 230) + pkt(280, 230) + pkt(440, 230), text(360, 420, "the best route", 30, "#2e7d32"), bg=GREEN),
        svg(tablet(200, 250, 240, 170, inner=screen_text(216, 146, ["Shark facts"], "#bfe3ff", 24) + rect(30, 60, 156, 70, "#9fd3ef", INK, 2, 6)),
            row(4, 380, 150, 40, lambda x, y: pkt(x, y, "#3aa55c")), text(440, 110, "1 2 3 4", 24, INK), omar(560), bg=BLUE),
    ],
    comprehension=[
        Q("What did Omar want to learn about?", "sharks", "trains", "storms", 1, LOOK(1),
          "Omar visited a page about sharks."),
        Q("Where does a web page live?", "on a computer called a server", "inside Omar's school backpack", "on a sticker on the router", 2, LOOK(2),
          "Every web page lives on a computer called a server."),
        Q("What is an IP address like?", "a home address for a house", "a password for a video game", "a name for a pet shark", 3, LOOK(3),
          "An IP address works like a home address for a house."),
        Q("What do routers do with each packet?", "send it on the best route", "turn it into a picture", "keep it in a box forever and ever", 6, LOOK(6),
          "Routers read each address and send each packet on the best route."),
        Q("What is the big idea of this story?", "Addresses and routers help information find you", "Sharks are the most important animals on the internet", "A tablet can only show one web page a day", 7, LAST,
          "Addresses and routers help information find you."),
    ],
    grammar=[
        Q("‘Each packet ___ Omar's IP address.’", "carried", "carry", "carrying", 5, "Change y to i before adding the past ending.",
          "Carried is the past form of carry, so y changes to i and we add ed.",
          T("For words like <b>carry</b>, change <b>y</b> to <b>i</b> and add <b>ed</b>, like <b>carried</b>.", "像 <b>carry</b> 这样以辅音加 <b>y</b> 结尾的词，变过去式时把 <b>y</b> 改成 <b>i</b> 再加 <b>-ed</b>，就是 <b>carried</b>。")),
        Q("‘Routers sent each packet on the best route, ___ crossing guards.’", "like", "than", "as if", 6, "This word compares two things that are alike.",
          "Like compares routers to crossing guards, because both point the way.",
          T("Use <b>like</b> to compare two things that are alike, like routers and crossing guards.", "<b>like</b> 像，用来比较两样相似的东西，比如把路由器比作指挥过马路的人。")),
        Q("‘When all the packets ___, Omar's tablet put them in order.’", "arrived", "arrive", "arrives", 7, "This happened in the past.",
          "Arrived tells us the packets came in the past.",
          T("Add <b>d</b> to words that end in <b>e</b> for the past, like <b>arrive</b> and <b>arrived</b>.", "以 <b>e</b> 结尾的词，变过去式只加 <b>-d</b>，比如 <b>arrive</b> 到达，过去式是 <b>arrived</b>。")),
    ],
    vocabulary=[
        Q("What is a server?", "a computer that stores web pages", "a waiter who brings food to your table", "a cable that plugs in", 2, LOOK(2),
          "A server is a computer where web pages live."),
        Q("What is a request?", "asking for something", "a kind of fish in the sea", "a broken cable", 4, LOOK(4),
          "A request is asking for something, like asking the server to send the shark page."),
        Q("What is a route?", "the way something travels", "a sticker with a big number on it", "a picture of a shark", 6, LOOK(6),
          "A route is the way something travels, and routers pick the best route."),
    ],
)


# ---------------------------------------------------------------- 3  Unit 6: AI (computer vision)
def pixels(x, y, n=8, size=20, hi=None):
    cols = ["#9fd3ef", "#8cc6e8", "#f0a35e", "#e8915a", "#d9d9d9", "#6cbf5c"]
    s = ""
    for r in range(n):
        for c in range(n):
            s += rect(x + c * size, y + r * size, size, size, cols[(r * 3 + c * 5 + r * c) % len(cols)], "#ffffff", 1, 0)
    return s


def cat_face(x, y, s=1.0, c="#f0a35e"):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + poly([(-30, -20), (-22, -56), (-6, -30)], c, INK, 2.5)
            + poly([(30, -20), (22, -56), (6, -30)], c, INK, 2.5) + circle(0, 0, 36, c, INK, 2.5) + circle(-13, -6, 5, INK, INK, 1) + circle(13, -6, 5, INK, INK, 1)
            + poly([(-5, 8), (5, 8), (0, 14)], "#e65a7a", INK, 1.5) + "</g>")


def stop_sign(x, y, s=1.0):
    import math
    pts = [(x + 40 * s * math.cos(math.pi / 8 + i * math.pi / 4), y + 40 * s * math.sin(math.pi / 8 + i * math.pi / 4)) for i in range(8)]
    return line(x, y + 40 * s, x, y + 130 * s, "#9aa3b5", 8 * s) + poly(pts, "#d9453c", INK, 3) + text(x, y + 8 * s, "STOP", int(22 * s), "#ffffff")


def box(x, y, w, h, label, c="#3aa55c"):
    return rect(x, y, w, h, "none", c, 5, 4) + rect(x, y - 30, len(label) * 13 + 16, 30, c, c, 0, 4) + text(x + 8, y - 8, label, 20, "#ffffff", "start")


lin = lambda x=560: person(x, "#f4b942", "#2c2933", True)
BOOKS["a-computer-that-can-see"] = dict(
    title="A Computer That Can See", subtitle="How Computer Vision Works", after="machine-learning-learning-from-examples", unit=6,
    focus=["camera", "pixels", "shapes", "vision", "examples", "patterns", "recognize"],
    pages=[
        "Lin's phone can find all her cat photos with one search. How does a computer know which pictures show a cat?",
        "A computer does not see the way we do. To a computer, a photo is a grid of tiny colored squares called pixels.",
        "Each pixel is saved as numbers. A photo from a phone camera can have millions of pixels.",
        "To learn, the computer studies thousands of examples that are labeled cat or not a cat. It looks for patterns in the pixels.",
        "It finds small things first, like edges and colors. Then it puts them together into shapes, like pointy ears and round eyes.",
        "This is called computer vision. It helps cars spot stop signs and helps doctors look at X-rays.",
        "Computer vision can recognize things in pictures, but it can still make mistakes. People should check its answers when it matters.",
    ],
    art=[
        svg(phone(150, 260, inner=cat_face(25, 50, .45), s=2.0), row(3, 330, 180, 110, lambda x, y: rect(x - 45, y - 45, 90, 90, "#fffdf6", INK, 2.5, 6) + cat_face(x, y + 8, .9)),
            row(3, 330, 320, 110, lambda x, y: rect(x - 45, y - 45, 90, 90, "#fffdf6", INK, 2.5, 6) + cat_face(x, y + 8, .9, ["#9aa3b5", "#f4f4f4", "#5b3a1e"][(x - 330) // 110])),
            lin(620), bg=LILAC),
        svg(room(), phone(230, 250, inner=cat_face(25, 50, .45), s=2.0), magnifier(420, 230, 1.2), text(300, 70, "Which ones are cats?", 30, "#5b3fc4"), lin(560), bg=LILAC, ground=FLOOR),
        svg(cat_face(170, 250, 2.2), arrow(290, 250, 360, 250, "#4a90d9"), pixels(380, 150, 10, 22), text(490, 110, "pixels", 30, "#c0392b"), bg=LILAC),
        svg(pixels(60, 120, 6, 40), text(180, 90, "tiny squares", 26, INK), '<g transform="translate(360,140)">'
            + "".join(text(c * 60 + 30, r * 44 + 30, str((r * 37 + c * 91) % 256), 22, INK, weight=700) for r in range(5) for c in range(5)) + "</g>",
            text(510, 90, "numbers", 26, INK), bg=LILAC),
        svg(row(4, 120, 150, 140, lambda x, y: rect(x - 55, y - 55, 110, 110, "#fffdf6", INK, 2.5, 6) + cat_face(x, y + 10, .9)
                + rect(x - 40, y + 64, 80, 28, "#c8f0c8", INK, 2, 6) + text(x, y + 84, "cat", 18, INK)),
            row(4, 120, 340, 140, lambda x, y: rect(x - 55, y - 55, 110, 110, "#fffdf6", INK, 2.5, 6) + ["", house(x, y + 40, .5), stop_sign(x, y - 20, .6), tree(x, y + 20, .5)][(x - 120) // 140 if (x - 120) // 140 else 0]
                + (cat_face(x, y + 10, .9, "#9aa3b5") if x == 120 else "")
                + rect(x - 50, y + 64, 100, 28, "#fde0dc", INK, 2, 6) + text(x, y + 84, "not a cat" if x > 120 else "cat", 18, INK)), bg=LILAC),
        svg(text(110, 90, "edges", 28, INK), line(60, 140, 160, 140, INK, 6) + line(60, 140, 110, 220, INK, 6),
            text(330, 90, "shapes", 28, INK), poly([(290, 220), (310, 140), (340, 200)], "#f0a35e", INK, 3) + circle(350, 240, 22, "#ffffff", INK, 3) + circle(350, 240, 8, INK, INK, 1),
            arrow(410, 200, 460, 200, "#4a90d9"), cat_face(560, 220, 1.8), box(470, 120, 180, 170, "cat 98%"), bg=LILAC),
        svg(rect(-90, 340, 880, 200, "#7d879c", "#7d879c", 0, 0), stop_sign(520, 170, 1.4), box(450, 100, 140, 150, "stop sign"),
            rect(80, 260, 220, 90, "#4a90d9", INK, 3, 26) + circle(130, 350, 26, INK, INK, 2) + circle(250, 350, 26, INK, INK, 2) + rect(110, 230, 140, 50, "#bfe3ff", INK, 3, 14),
            bg=BLUE, ground="#7d879c"),
        svg(phone(150, 250, inner=cat_face(25, 50, .45, "#c99a64"), s=2.0), box(420, 140, 140, 140, "cat?", "#d9453c"), '<g transform="translate(490,230) scale(1.5)">'
            + circle(0, 0, 30, "#c99a64", INK, 2.5) + circle(-10, -4, 4, "#5a3a1e", "#5a3a1e", 1) + circle(8, 4, 4, "#5a3a1e", "#5a3a1e", 1) + "</g>",
            text(490, 360, "a muffin!", 28, "#c0392b"), lin(640), bg=LILAC),
    ],
    comprehension=[
        Q("What can Lin's phone find with one search?", "all her cat photos", "all her lost toys", "all her school books", 1, LOOK(1),
          "Lin's phone can find all her cat photos with one search."),
        Q("What is a photo to a computer?", "a grid of tiny colored squares", "a story with words and sounds", "a song that plays very softly at night", 2, LOOK(2),
          "To a computer, a photo is a grid of tiny colored squares called pixels."),
        Q("What does the computer study to learn?", "thousands of labeled examples", "one big book about pets", "the sounds that cats make when they play", 4, LOOK(4),
          "The computer studies thousands of examples that are labeled cat or not a cat."),
        Q("What does the computer find first?", "edges and colors", "names and ages", "smells and sounds", 5, LOOK(5),
          "It finds small things first, like edges and colors."),
        Q("What is the big idea of this story?", "Computer vision finds patterns in pixels but can make mistakes", "Computers see pictures in the very same way that people do", "Phones can only find photos of cats and never anything else at all", 7, LAST,
          "Computer vision can recognize things in pictures, but it can still make mistakes."),
    ],
    grammar=[
        Q("‘A computer does not see the way we ___.’", "do", "does", "done", 2, "This word goes with we.",
          "We do is correct, because do goes with we.",
          T("Say <b>we do</b> and <b>it does</b>, like a computer <b>does</b> not see the way we <b>do</b>.", "主语是 <b>we</b> 时用 <b>do</b>，是 <b>it</b> 时用 <b>does</b>，比如 a computer <b>does</b> not see the way we <b>do</b>。")),
        Q("‘It finds small things ___, like edges and colors.’", "first", "last", "never", 5, "This word tells the order.",
          "First tells the order, small things come before shapes.",
          T("Order words like <b>first</b> and <b>then</b> tell what happens before and after.", "<b>first</b> 首先、<b>then</b> 然后这类词表示事情的先后顺序。")),
        Q("‘A photo can have ___ of pixels.’", "millions", "million", "a million", 3, "This word means a very, very big number, more than one million.",
          "Millions of means many millions, a very big number.",
          T("Say <b>millions of</b> for a very big number, like <b>millions of</b> pixels.", "<b>millions of</b> 表示数以百万计，非常多，比如 <b>millions of</b> pixels，几百万个像素。")),
    ],
    vocabulary=[
        Q("What are pixels?", "tiny colored squares in a picture", "little cats that live inside of phones", "small buttons on a camera", 2, LOOK(2),
          "Pixels are tiny colored squares that make up a photo."),
        Q("What does recognize mean?", "know what something is", "forget where something is", "paint something a new color", 7, LAST,
          "To recognize means to know what something is, like computer vision does."),
        Q("What is computer vision?", "helping computers find things in pictures", "glasses that people wear to read their books", "a camera that takes no photos", 6, LOOK(6),
          "Computer vision helps computers find things in pictures, like stop signs."),
    ],
)


# ---------------------------------------------------------------- 4  Unit 6: AI (AI helpers, when to trust)
def speaker(x, y, s=1.0, talk=False):
    g = '<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-34, -50, 68, 100, "#5b6478", INK, 3, 30) + rect(-30, -46, 60, 12, "#4fc6e8", INK, 1.5, 6) + "</g>"
    return g + (waves(x + 60, y - 10, 2, "#4fc6e8") if talk else "")


jay = lambda x=560: person(x, "#4a90d9", "#2c2933", False, "#a8744a")
aunt = lambda x=650: grown(x, "#e65a7a", "#2c2933", True, "#a8744a")
BOOKS["ai-helpers-around-us"] = dict(
    title="AI Helpers Around Us", subtitle="When Can We Trust Them?", after="a-computer-that-can-see", unit=6,
    focus=["helper", "trusted", "check", "facts", "sources", "private", "decide"],
    pages=[
        "Jay asks the kitchen speaker to set a timer, play a song, and tell the weather. The speaker is an AI helper.",
        "AI helpers are all around us. They suggest videos, finish our words when we type, and answer questions.",
        "For homework, Jay asked a chatbot, ‘How many legs does a spider have?’ It said eight. His science book said eight too.",
        "Then Jay asked who won the town spelling bee last week. The chatbot gave a name, but it was wrong!",
        "Aunt May explained, ‘AI makes its best guess from what it learned. It may not know new facts, and it can sound sure even when it is wrong.’",
        "‘So check important facts with trusted sources,’ she said. ‘And never tell an AI helper private things, like your address.’",
        "AI helpers can save time, but people still need to think, check, and decide. You are the boss of your own brain.",
    ],
    art=[
        svg(room(), speaker(260, 300, 1.4, True), bubble(340, 90, 280, 70, "Timer set for 5 minutes", 20), jay(560), bg=CREAM, ground=FLOOR),
        svg(room(), speaker(200, 300, 1.4, True), text(200, 140, "Hey, timer!", 26, "#5b3fc4"), jay(480), bg=CREAM, ground=FLOOR),
        svg(tablet(140, 160, 170, 120, inner=row(3, 20, 30, 50, lambda x, y: rect(x - 18, y - 14, 36, 28, "#9fd3ef", INK, 2, 4)) + row(3, 20, 76, 50, lambda x, y: rect(x - 18, y - 14, 36, 28, "#f4b942", INK, 2, 4))),
            text(140, 280, "suggests videos", 22, INK), phone(350, 180, inner=rect(4, 20, 42, 10, "#9aa3b5", "#9aa3b5", 0, 2) + rect(4, 60, 42, 14, "#bfe3ff", INK, 1.5, 4), s=1.3),
            text(350, 280, "finishes words", 22, INK), speaker(540, 200, 1.2, True), text(540, 280, "answers questions", 22, INK), jay(330), bg=CREAM),
        svg(laptop(200, 320, w=260, inner=screen_text(240, 141, ["Spider legs?", "Eight."], "#ffffff", 22)), rect(400, 200, 140, 110, "#3aa55c", INK, 3, 6),
            text(470, 250, "Science", 20, "#ffffff"), text(470, 280, "8 legs", 20, "#ffffff"), check_mark(600, 220), jay(600), bg=CREAM),
        svg(laptop(220, 320, w=280, inner=screen_text(260, 152, ["Spelling bee winner?", "Sam Lee"], "#ffffff", 20)), cross(420, 180),
            text(520, 120, "Wrong!", 34, "#c0392b"), jay(560), bg=CREAM),
        svg(room(), robot(180, 360, s=1.2), bubble(240, 80, 300, 60, "I am sure!", 26), text(380, 200, "best guess", 30, "#c0392b"), jay(500), aunt(600), bg=CREAM, ground=FLOOR),
        svg(rect(80, 150, 130, 160, "#3aa55c", INK, 3, 6), text(145, 240, "book", 22, "#ffffff"), rect(240, 150, 130, 160, "#fff6d8", INK, 3, 6), text(305, 240, "teacher", 22, INK),
            rect(400, 150, 130, 160, "#bfe3ff", INK, 3, 6), text(465, 240, "news", 22, INK), text(305, 110, "trusted sources", 30, "#2e7d32"),
            house(160, 440, .6), cross(240, 400), text(330, 410, "private", 24, "#c0392b"), aunt(640), bg=CREAM),
        svg(robot(170, 360, s=1.1), text(400, 130, "think", 36, "#5b3fc4"), text(400, 190, "check", 36, "#2e7d32"), text(400, 250, "decide", 36, "#c0392b"), jay(580), bg=CREAM),
    ],
    comprehension=[
        Q("What does Jay ask the kitchen speaker to do?", "set a timer, play a song, and tell the weather", "make dinner, wash the dishes, and clean up", "walk the dog, feed the cat, and water all the plants", 1, LOOK(1),
          "Jay asks the speaker to set a timer, play a song, and tell the weather."),
        Q("How many legs did the chatbot say a spider has?", "eight", "seven", "three", 3, LOOK(3),
          "The chatbot said eight, and the science book said eight too."),
        Q("What went wrong with the spelling bee question?", "the chatbot gave the wrong name", "the chatbot would not answer at all", "the speaker played a song", 4, LOOK(4),
          "The chatbot gave a name, but it was wrong."),
        Q("Why can AI be wrong?", "it makes its best guess and may not know new facts", "it does not like to answer questions about spelling", "it is always tired after lunch", 5, LOOK(5),
          "AI makes its best guess from what it learned, and it may not know new facts."),
        Q("What is the big idea of this story?", "AI helps, but people still think, check, and decide", "AI is always right, so we never need to check anything", "Speakers in kitchens are better than books", 7, LAST,
          "AI helpers can save time, but people still need to think, check, and decide."),
    ],
    grammar=[
        Q("‘It can sound sure ___ when it is wrong.’", "even", "ever", "every", 5, "This word shows something is surprising.",
          "Even shows a surprise, AI sounds sure at the very time it is wrong.",
          T("<b>Even when</b> shows a surprise, like it sounds sure <b>even when</b> it is wrong.", "<b>even when</b> 即使……的时候，表示出人意料，比如 it sounds sure <b>even when</b> it is wrong，就算错了，听起来也很肯定。")),
        Q("‘___ tell an AI helper private things.’", "Never", "Always", "Often", 6, "This is a strong safety rule.",
          "Never means not at any time, a strong safety rule.",
          T("<b>Never</b> makes a strong rule, like <b>never</b> tell private things.", "<b>never</b> 永远不要，用来说很严格的规定，比如 <b>never</b> tell private things，千万不要说隐私信息。")),
        Q("‘His science book said eight ___.’", "too", "to", "two", 3, "This word means also.",
          "Too means also, the book said eight as well.",
          T("The word <b>too</b> means also. Do not mix it up with <b>to</b> or <b>two</b>, which sound the same.", "<b>too</b> 也，意思是 also。它和 <b>to</b>、<b>two</b> 发音一样，别弄混了。")),
    ],
    vocabulary=[
        Q("What is a trusted source?", "a place you can count on for true facts", "a website that plays lots and lots of games", "a friend who tells funny jokes", 6, LOOK(6),
          "A trusted source is a place you can count on for facts, like a book or a teacher."),
        Q("What does private mean?", "just for you and your family", "shared with everyone online", "funny and silly in every single way", 6, LOOK(6),
          "Private things, like your address, are just for you and your family."),
        Q("What does decide mean?", "make a choice", "forget a fact", "sing a song", 7, LAST,
          "To decide means to make a choice, and people still need to decide, not just the AI."),
    ],
)


# ---------------------------------------------------------------- 5  Unit 7: Society (accessibility)
def wheelchair(x, y):
    return (circle(x, y, 38, "none", INK, 6) + circle(x, y, 4, INK, INK, 1) + rect(x - 30, y - 70, 50, 14, "#4a90d9", INK, 2.5, 4)
            + rect(x + 14, y - 120, 12, 64, "#4a90d9", INK, 2.5, 4) + circle(x - 40, y + 28, 10, "none", INK, 4))


def captions(w, h, t):
    return rect(0, 0, w, h, "#9fd3ef", INK, 0, 0) + circle(w // 2, h // 2 - 16, 20, "#f6c99a", INK, 2) + rect(6, h - 34, w - 12, 28, "#2f3342", INK, 0, 4) + text(w // 2, h - 14, t, 15, "#ffffff", weight=700)


def big_text(w, h):
    return rect(0, 0, w, h, "#ffffff", INK, 0, 0) + text(w // 2, h // 2 + 16, "Aa", 48, INK)


def speaker_like(x, y):
    return rect(x - 30, y - 40, 60, 80, "#5b6478", INK, 3, 26) + rect(x - 26, y - 36, 52, 10, "#4fc6e8", INK, 1.5, 5) + waves(x + 54, y - 6, 2, "#4fc6e8")


ella = lambda x=560: person(x, "#9a6ad0", "#c9a06a", True)
ben = lambda x=420: kid(x, 400, "#3aa06a", "#2c2933", "#c98d5c", 1.4)
grandpa = lambda x=640: grown(x, "#7a6ab0", "#d8d8d8")
BOOKS["technology-for-everyone"] = dict(
    title="Technology for Everyone", subtitle="Designing So All People Can Use It", after="computers-everywhere", unit=7,
    focus=["accessible", "captions", "screen", "reader", "voice", "designers", "everyone"],
    pages=[
        "Ella's class watched a video, but her friend Ben, who is deaf, could not hear it. Then the teacher turned on captions.",
        "Captions are words on the screen that show what people say. Now Ben could follow the whole video.",
        "When technology is easy for all people to use, we call it accessible. Many tools have helpful settings built in.",
        "Ella's grandpa cannot see small print well. He makes the text on his phone big and bright, so he can read his messages.",
        "Some people who are blind use a screen reader. It reads the words on the screen out loud.",
        "Other people use voice commands, special keyboards, or switches to control a computer when using their hands is hard.",
        "Good designers think about everyone from the start. When technology is accessible, more people can learn, play, and share.",
    ],
    art=[
        svg(room(), monitor(250, 280, inner=captions(190, 119, "Hello, class!"), w=210), ben(470), ella(560), grandpa(650), bg=PINK, ground=FLOOR),
        svg(room(), monitor(250, 280, inner=captions(190, 119, "...").replace('"#2f3342"', '"#9fd3ef"'), w=210), text(250, 80, "Ben can't hear it", 28, "#c0392b"),
            ben(470), ella(560), bg=PINK, ground=FLOOR),
        svg(room(), monitor(260, 290, inner=captions(210, 133, "Bees make honey."), w=230), text(260, 80, "captions", 34, "#2e7d32"), ben(500), ella(590), bg=PINK, ground=FLOOR),
        svg(rect(80, 120, 240, 200, "#ffffff", INK, 3, 12), gear(160, 200, 26), text(250, 210, "Settings", 24, INK), check_mark(140, 290, .7), text(240, 300, "accessible", 22, "#2e7d32"),
            ella(500), ben(580), bg=PINK),
        svg(phone(260, 250, inner=big_text(50, 84), s=2.0), text(260, 80, "big, bright text", 30, "#2e7d32"), grandpa(560), bg=PINK),
        svg(room(), laptop(240, 320, w=260, inner=screen_text(240, 141, ["The cat sat", "on the mat."], "#ffffff", 22)), waves(420, 220, 3, "#5b3fc4"),
            text(420, 120, "‘The cat sat on the mat.’", 24, "#5b3fc4"), grown(560, "#f4b942", "#2c2933", True, "#c98d5c"), bg=PINK, ground=FLOOR),
        svg(room(), speaker_like(140, 280), text(140, 160, "voice", 24, INK), rect(250, 260, 140, 60, "#ffffff", INK, 3, 8) + row(5, 270, 290, 25, lambda x, y: rect(x - 9, y - 9, 18, 18, "#ffd23f", INK, 2, 4)),
            text(320, 160, "big keys", 24, INK), circle(480, 290, 36, "#f26b5b", INK, 4), text(480, 160, "switch", 24, INK), wheelchair(620, 370), bg=PINK, ground=FLOOR),
        svg(rect(60, 80, 360, 260, "#ffffff", INK, 3, 10), text(240, 130, "Designers ask", 26, "#5b3fc4"), text(240, 190, "Can everyone use it?", 26, INK),
            check_mark(240, 260), ben(470), ella(540), grandpa(640), bg=PINK),
    ],
    comprehension=[
        Q("Why could Ben not hear the video at first?", "Ben is deaf", "the video was short", "Ben was at home", 1, LOOK(1),
          "Ben, who is deaf, could not hear the video."),
        Q("What are captions?", "words on the screen that show what people say", "pictures that move around when you touch the screen", "songs that play at the end of a video", 2, LOOK(2),
          "Captions are words on the screen that show what people say."),
        Q("How does Ella's grandpa read his messages?", "he makes the text big and bright", "he asks Ben to read them all to him", "he prints them on paper", 4, LOOK(4),
          "He makes the text on his phone big and bright."),
        Q("What does a screen reader do?", "reads the words on the screen out loud", "cleans the screen when it is dirty and full of spots", "turns the screen off at night", 5, LOOK(5),
          "A screen reader reads the words on the screen out loud."),
        Q("What is the big idea of this story?", "Accessible technology lets more people take part", "Captions are only useful for very, very long videos", "Only grandpas need special phone settings", 7, LAST,
          "When technology is accessible, more people can learn, play, and share."),
    ],
    grammar=[
        Q("‘Her friend Ben, ___ is deaf, could not hear it.’", "who", "which", "what", 1, "This word tells about a person.",
          "Who is used to tell more about a person, Ben.",
          T("Use <b>who</b> to add facts about a person, like Ben, <b>who</b> is deaf.", "说明一个人的情况时用 <b>who</b>，比如 Ben, <b>who</b> is deaf，用 who 补充说明本听不见。")),
        Q("‘He makes the text big and bright, ___ he can read his messages.’", "so", "but", "or", 4, "The second part tells why he does it.",
          "So tells the reason he makes the text big, so he can read.",
          T("<b>So</b> can tell the reason or result, like he makes it big, <b>so</b> he can read.", "<b>so</b> 可以表示目的或结果，比如 he makes it big, <b>so</b> he can read，他把字调大，这样就能看清了。")),
        Q("‘Good designers think about ___ from the start.’", "everyone", "everyones", "every", 7, "This one word means all people.",
          "Everyone means all people.",
          T("<b>Everyone</b> is one word that means all people.", "<b>everyone</b> 是一个词，意思是所有人。")),
    ],
    vocabulary=[
        Q("What does accessible mean?", "easy for all people to use", "very loud and very fast to use", "only for grown-ups", 3, LOOK(3),
          "Accessible means easy for all people to use."),
        Q("What is a voice command?", "telling a computer what to do by talking", "a song that you sing in music class with friends", "a loud noise from a broken speaker", 6, LOOK(6),
          "A voice command lets you control a computer by talking."),
        Q("What does a designer do?", "plans how something will look and work", "drives a car to school and back each day", "fixes broken shoes at the shop", 7, LAST,
          "Designers plan how something will look and work, and good designers think about everyone."),
    ],
)



# ---------------------------------------------------------------- 6  Unit 7: Society (is it true online?)
def post(x, y, w, lines, head="#bfe3ff", img=None):
    s = rect(x, y, w, 50 + 32 * len(lines) + (100 if img else 0), "#ffffff", INK, 3, 10) + rect(x, y, w, 40, head, INK, 3, 10) + circle(x + 24, y + 20, 12, "#f6c99a", INK, 2)
    yy = y + 70
    if img:
        s += '<g transform="translate(%d,%d)">%s</g>' % (x + 20, y + 50, img)
        yy += 100
    for i, t in enumerate(lines):
        s += text(x + w // 2, yy + i * 32, t, 20, INK, weight=700)
    return s


def flying_pig(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + '<ellipse cx="0" cy="0" rx="40" ry="26" fill="#f7b5c8" stroke="%s" stroke-width="2.5"/>' % INK
            + '<path d="M-10,-20 q-20,-40 -40,-10 q20,0 40,10z" fill="#ffffff" stroke="%s" stroke-width="2"/>' % INK + circle(36, -4, 12, "#f7b5c8", INK, 2)
            + circle(40, -4, 3, INK, INK, 1) + circle(28, -12, 3, INK, INK, 1) + "</g>")


QS = ["Who made it?", "Why was it made?", "Do other sites agree?"]
zoe = lambda x=560: person(x, "#f26b5b", "#8a4a1e", True)
dad = lambda x=650: grown(x, "#4f8a8b", "#2c2933", False, "#c98d5c")
BOOKS["is-it-true-online"] = dict(
    title="Is It True Online?", subtitle="Checking What We See and Read", after="technology-for-everyone", unit=7,
    focus=["true", "post", "source", "evidence", "check", "photo", "agree"],
    pages=[
        "Zoe saw a post with a photo of a pig with wings. It said, ‘Flying pigs spotted on a farm! Share now!’",
        "Zoe wanted to share it, but Dad said, ‘Wait. Not everything online is true. Let's check it first.’",
        "Anyone can make a post, and photos can be changed with apps. Some posts are jokes, and some try to trick you.",
        "‘Ask three questions,’ Dad said. ‘Who made it? Why did they make it? Do other trusted sites agree?’",
        "The post came from a joke page. No news sites or science sites said anything about flying pigs.",
        "Then Zoe found a post that said bees help plants grow food. A science museum and her library book agreed, so it was true.",
        "Before you believe or share something online, stop and check the source and the evidence. Being careful helps everyone.",
    ],
    art=[
        svg(post(60, 60, 340, ["Flying pigs on a farm!", "Share now!"], img=flying_pig(150, 50, 1.1)), zoe(520), bg=BLUE),
        svg(room(), tablet(260, 230, 260, 190, inner=post(10, 10, 216, ["Flying pigs!"], img=flying_pig(88, 40, .8))), zoe(500), bg=BLUE, ground=FLOOR),
        svg(room(), tablet(220, 230, 240, 180, inner=post(10, 10, 196, ["Share now!"], img=flying_pig(78, 40, .8))), text(460, 90, "Wait!", 36, "#c0392b"), zoe(480), dad(590), bg=BLUE, ground=FLOOR),
        svg(flying_pig(160, 200, 1.4), arrow(260, 200, 330, 200, "#4a90d9"), '<g transform="translate(450,200) scale(1.4)">'
            + '<ellipse cx="0" cy="0" rx="40" ry="26" fill="#f7b5c8" stroke="%s" stroke-width="2.5"/>' % INK + circle(36, -4, 12, "#f7b5c8", INK, 2) + "</g>",
            text(330, 330, "photos can be changed", 30, "#c0392b"), bg=BLUE),
        svg(rect(60, 80, 380, 200, "#ffffff", INK, 3, 10) + "".join(text(250, 140 + i * 50, q, 26, INK) for i, q in enumerate(QS)), zoe(520), dad(620), bg=BLUE),
        svg(post(50, 80, 260, ["Joke Page"], head="#f4b942"), rect(360, 80, 200, 70, "#ffffff", INK, 3, 8) + text(460, 122, "News", 24, INK) + cross(590, 115),
            rect(360, 180, 200, 70, "#ffffff", INK, 3, 8) + text(460, 222, "Science", 24, INK) + cross(590, 215), zoe(600), bg=BLUE),
        svg(post(40, 80, 260, ["Bees help plants", "grow food."], head="#c8f0c8"), rect(360, 80, 200, 70, "#ffffff", INK, 3, 8) + text(460, 122, "Museum", 24, INK) + check_mark(600, 115),
            rect(360, 180, 200, 70, "#3aa55c", INK, 3, 8) + text(460, 222, "Library book", 22, "#ffffff") + check_mark(600, 215), zoe(620), bg=GREEN),
        svg(rect(60, 80, 380, 260, "#ffffff", INK, 3, 10), text(250, 140, "STOP", 34, "#c0392b"), text(250, 200, "check the source", 26, INK),
            text(250, 260, "look for evidence", 26, INK), text(250, 320, "then decide", 26, INK), zoe(530), dad(630), bg=BLUE),
    ],
    comprehension=[
        Q("What did the post show?", "a pig with wings", "a cat with a hat", "a cow on the moon", 1, LOOK(1),
          "Zoe saw a post with a photo of a pig with wings."),
        Q("What did Dad say about things online?", "not everything online is true", "everything online is a joke", "only photos are ever true", 2, LOOK(2),
          "Dad said, not everything online is true."),
        Q("Which is one of Dad's three questions?", "Who made it?", "What color is it?", "How big is the farm?", 4, LOOK(4),
          "Dad's first question was, who made it?"),
        Q("Where did the flying pig post come from?", "a joke page", "a science museum", "a news site", 5, LOOK(5),
          "The post came from a joke page."),
        Q("What is the big idea of this story?", "Check the source and evidence before you share", "Share every post right away so friends see it", "Pigs really can fly if the photo shows it", 7, LAST,
          "Before you believe or share something online, check the source and the evidence."),
    ],
    grammar=[
        Q("‘___ everything online is true.’", "Not", "No", "None", 2, "This word makes the sentence mean the opposite.",
          "Not everything means some things are true, but some are not.",
          T("<b>Not everything</b> means some things are, but some are not.", "<b>not everything</b> 并不是所有的，意思是有些是真的，有些不是。")),
        Q("‘A science museum and her library book ___.’", "agreed", "agree", "agrees", 6, "This happened in the past.",
          "Agreed tells us the two sources said the same thing in the past.",
          T("<b>Agree</b> ends in <b>e</b>, so just add <b>d</b> for the past, like <b>agreed</b>.", "<b>agree</b> 以 <b>e</b> 结尾，变过去式只加 <b>-d</b>，就是 <b>agreed</b>。")),
        Q("‘Some posts are jokes, and ___ try to trick you.’", "some", "any", "much", 3, "This word means a few of them.",
          "Some means a few of them, so some posts are jokes and some are tricks.",
          T("Use <b>some</b> and <b>some</b> to tell about two groups, like <b>some</b> are jokes, and <b>some</b> try to trick you.", "用 <b>some ... some ...</b> 说两部分，意思是有的……有的……，比如有的是玩笑，有的想骗你。")),
    ],
    vocabulary=[
        Q("What is a post?", "something people put online for others to see", "a wooden pole in a farm fence", "a letter you mail at the post office on the corner", 1, LOOK(1),
          "A post is something people put online, like the flying pig photo."),
        Q("What is evidence?", "facts that show something is true", "a funny joke about pigs", "a button to share a post with all your friends", 7, LAST,
          "Evidence is facts that show something is true."),
        Q("What does agree mean?", "say the same thing", "tell a very funny joke", "make a new photo", 4, LOOK(4),
          "Agree means say the same thing, like trusted sites that agree."),
    ],
)
