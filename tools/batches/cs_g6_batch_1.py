"""Grade 6 Computer Science, batch 1: three books so every Grade 6 unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_g6_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, text, circle, rect, poly, line, row
from cs_art import (tablet, laptop, monitor, phone, router, waves, wire, house, desk, sun, tree, robot, check_mark, cross, arrow,
                    server, cloud, bubble, chip, gear, bars, grid, lock, INK)

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "databases-and-queries"
GRADE, BAND, MINUTES = "Grade 6", "Fluent Reader", "12 min"
BOOKS = {}

CREAM, BLUE, GREEN, PINK, LILAC, SAND = "#fdf3e1", "#e6f2fb", "#eef8de", "#fbe9f0", "#efeafb", "#f7efe2"
FLOOR = "#e8d8bf"
room = lambda c=FLOOR: rect(-90, 380, 880, 160, c, c, 0, 0)


def person(x, shirt, hair="#5b3a1e", long_hair=False, skin="#f6c99a"):
    return kid(x, 400, shirt, hair, skin, 1.4, long_hair=long_hair)


def grown(x, shirt, hair="#2c2933", long_hair=False, skin="#e0a878"):
    return kid(x, 370, shirt, hair, skin, 1.9, "#5a4a3a", long_hair)


def card(x, y, w, h, title, lines, head="#d9e7fb", size=20):
    s = rect(x, y, w, h, "#ffffff", INK, 3, 10) + rect(x, y, w, 40, head, INK, 3, 10) + text(x + w // 2, y + 28, title, 22, INK)
    return s + "".join(text(x + w // 2, y + 76 + i * (size + 14), t, size, INK, weight=700) for i, t in enumerate(lines))


# ---------------------------------------------------------------- 1  Unit 1: Internet of Things
def thermostat(x, y, t="68"):
    return circle(x, y, 50, "#ffffff", INK, 4) + circle(x, y, 38, "#e6f2fb", INK, 2) + text(x, y + 10, t, 28, INK)


def bulb(x, y, on=True):
    return circle(x, y, 30, "#ffe27a" if on else "#e6e9f2", INK, 3) + rect(x - 14, y + 26, 28, 22, "#9aa3b5", INK, 2.5, 4)


def doorbell(x, y):
    return rect(x - 26, y - 46, 52, 92, "#3d4254", INK, 3, 12) + circle(x, y - 18, 12, "#9fd3ef", INK, 2) + circle(x, y + 20, 10, "#f4b942", INK, 2)


def fridge(x, y):
    return rect(x - 60, y - 220, 120, 220, "#e6e9f2", INK, 3, 10) + line(x - 60, y - 140, x + 60, y - 140, INK, 3) + rect(x - 40, y - 200, 60, 40, "#9fd3ef", INK, 2, 4)


def iot_ring(cx, cy):
    things = [thermostat(cx - 220, cy - 80), bulb(cx - 220, cy + 90), doorbell(cx + 220, cy - 80), '<g transform="translate(%d,%d) scale(.5)">%s</g>' % (cx + 220, cy + 170, fridge(0, 0))]
    s = router(cx, cy + 20, .8) + waves(cx, cy - 30, 3)
    for (tx, ty) in [(cx - 160, cy - 70), (cx - 160, cy + 80), (cx + 160, cy - 70), (cx + 160, cy + 80)]:
        s += line(cx, cy + 10, tx, ty, "#4a90d9", 3)
    return s + "".join(things)


dev = lambda x=580: person(x, "#3aa06a", "#2c2933", False, "#a8744a")
mom = lambda x=660: grown(x, "#b05ab0", "#2c2933", True, "#a8744a")
BOOKS["the-internet-of-things"] = dict(
    title="The Internet of Things", subtitle="Everyday Devices That Connect", after="operating-systems-the-program-that-runs-everything", unit=1,
    focus=["devices", "sensors", "connected", "network", "data", "security", "updates"],
    pages=[
        "Dev's phone buzzed during science class. The doorbell camera at home had spotted a delivery driver leaving a package on the porch.",
        "His family's doorbell, thermostat, and lights are all connected to the internet. Together, everyday objects like these are called the Internet of Things.",
        "Each device has sensors, a small computer, and a way to join a network. The thermostat measures temperature, and the doorbell senses motion.",
        "The devices send data to apps and to servers in the cloud. The thermostat learned that Dev's family leaves at eight, so it lowers the heat to save energy.",
        "Cities use the Internet of Things too. Sensors in parking spots show open spaces, and sensors in pipes warn workers about leaks before they flood a street.",
        "But every connected device is another door into a network. Weak passwords and old software can let attackers spy or take control of a device.",
        "To stay safe, change default passwords, install updates, and only connect devices you really need. Smart devices are useful when security comes first.",
    ],
    art=[
        svg(iot_ring(350, 220), text(350, 55, "connected things", 28, "#5b3fc4"), bg=BLUE),
        svg(room(), desk(220, 320, 300), phone(240, 230, inner=rect(0, 0, 50, 84, "#9fd3ef", INK, 0, 0) + rect(10, 30, 30, 26, "#c99a64", INK, 2, 3), s=1.6),
            bubble(320, 80, 280, 60, "Package delivered!", 22), dev(500), bg=BLUE, ground=FLOOR),
        svg(iot_ring(350, 220), bg=BLUE),
        svg(thermostat(150, 200), text(150, 300, "temperature", 22, INK), doorbell(350, 200), text(350, 300, "motion", 22, INK), chip(550, 200, 1.0, "CPU"),
            text(550, 300, "tiny computer", 22, INK), text(350, 400, "sensors + computer + network", 28, "#5b3fc4"), bg=BLUE),
        svg(thermostat(130, 220, "62"), arrow(200, 220, 290, 160, "#4a90d9"), cloud(400, 140, 1.0), server(400, 380, 140), bubble(480, 220, 210, 60, "Gone at 8", 22), bg=BLUE),
        svg(rect(-90, 330, 880, 210, "#7d879c", "#7d879c", 0, 0) + "".join(rect(40 + i * 130, 360, 110, 60, "#ffffff", "#ffffff", 0, 0) for i in range(5)),
            "".join(circle(95 + i * 130, 330, 12, "#4fc26b" if i % 2 else "#d9453c", INK, 2) for i in range(5)), text(350, 120, "smart city", 34, "#5b3fc4"),
            wire([(60, 250), (640, 250)], "#9aa3b5", 18), circle(400, 250, 10, "#4fc6e8", INK, 2), text(400, 220, "leak sensor", 22, INK), bg=BLUE, ground="#7d879c"),
        svg(iot_ring(300, 220), lock(640, 330, 1.3, "#d9453c", True), text(620, 450, "weak password", 24, "#c0392b"), bg=BLUE),
        svg(card(40, 70, 320, 290, "stay safe", ["change passwords", "install updates", "connect only", "what you need"], "#c8f0c8"), lock(500, 220, 1.8, "#3aa55c"), dev(620), bg=BLUE),
    ],
    comprehension=[
        Q("What did the doorbell camera spot?", "a delivery driver leaving a package", "a stray cat sleeping on the welcome mat", "Dev's friend ringing the bell for a visit", 1, LOOK(1),
          "The doorbell camera spotted a delivery driver leaving a package."),
        Q("What is the Internet of Things?", "everyday objects connected to the internet", "a website that sells toys and other things", "a list of all the things inside a house", 2, LOOK(2),
          "Everyday objects connected to the internet are called the Internet of Things."),
        Q("What did the thermostat learn?", "the family leaves at eight", "the family likes pizza", "the doorbell rings twice", 4, LOOK(4),
          "The thermostat learned that Dev's family leaves at eight."),
        Q("How do sensors help in pipes?", "they warn workers about leaks", "they make the water taste better", "they turn water into ice in winter", 5, LOOK(5),
          "Sensors in pipes warn workers about leaks before they flood a street."),
        Q("What is the big idea of this story?", "Connected devices are useful when security comes first", "Every object in a home should be connected to the internet", "Old software and default passwords keep devices the safest", 7, LAST,
          "Smart devices are useful when security comes first."),
    ],
    grammar=[
        Q("‘Every connected device is ___ door into a network.’", "another", "other", "others", 6, "This word means one more.",
          "Another means one more, so each device adds one more door.",
          T("Use <b>another</b> before one thing to mean one more, like <b>another</b> door.", "<b>another</b> 又一个，后面接单数名词，比如 <b>another</b> door，又多了一扇门。")),
        Q("‘Sensors warn workers about leaks ___ they flood a street.’", "before", "because", "unless", 5, "This word tells about time.",
          "Before tells about time, the warning comes earlier than the flood.",
          T("<b>Before</b> tells that one thing happens earlier than another.", "<b>before</b> 在……之前，表示一件事比另一件事先发生。")),
        Q("‘Smart devices are useful ___ security comes first.’", "when", "whom", "whose", 7, "This word tells under what condition.",
          "When tells the condition that makes the devices useful.",
          T("<b>When</b> can tell the condition for something, like useful <b>when</b> security comes first.", "<b>when</b> 也可以表示条件，比如 useful <b>when</b> security comes first，在安全放在第一位时才有用。")),
    ],
    vocabulary=[
        Q("What does connected mean here?", "joined to a network", "tied with a rope", "painted the same color", 2, LOOK(2),
          "Connected means joined to a network, like devices on the internet."),
        Q("What are updates?", "new versions of software that fix problems", "short notes your friends send to you each day", "new batteries you put into a remote control", 7, LAST,
          "Updates are new versions of software that fix problems and keep devices safe."),
        Q("What is security?", "keeping things safe from harm or attack", "making a device look shiny and new", "turning the lights on and off each day", 7, LAST,
          "Security means keeping devices safe from attackers."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 3: messy data
MESSY = [["name", "pet", "age"], ["Ana", "dog", "11"], ["ana", "Dog", "11"], ["Ben", "cat", "eleven"], ["Cy", "", "12"], ["Dee", "fish", "112"]]
CLEAN = [["name", "pet", "age"], ["Ana", "dog", "11"], ["Ben", "cat", "11"], ["Cy", "?", "12"], ["Dee", "fish", "12"]]


def table(x, y, rows, bad=(), cw=110, ch=40):
    s = grid(x, y, rows, cw, ch)
    for (r, c) in bad:
        s += rect(x + c * cw + 3, y + r * ch + 3, cw - 6, ch - 6, "none", "#d9453c", 4, 4)
    return s


aya = lambda x=580: person(x, "#f26b5b", "#2c2933", True)
noah = lambda x=660: person(x, "#4a90d9", "#8a4a1e")
BOOKS["cleaning-messy-data"] = dict(
    title="Cleaning Messy Data", subtitle="Fixing Data Before You Use It", after="databases-and-queries", unit=3,
    focus=["survey", "messy", "duplicates", "missing", "format", "cleaning", "errors"],
    pages=[
        "Aya and Noah ran an online survey about pets for the school newsletter. Within a day, 140 students had answered. Now they could make a chart, or so they thought.",
        "When they opened the table, the data was messy. Some students had answered twice, so their rows were duplicates that would count them two times.",
        "Some people typed Dog with a capital letter and some typed dog. A computer treats those as two different answers unless you make them the same.",
        "Ages were in different formats, like 11 and eleven, and one student typed 112 by mistake. Some boxes were left empty, so that data was missing.",
        "Data cleaning means finding and fixing problems like these before you analyze. They removed duplicates, used one format, and fixed the impossible age.",
        "For missing answers, they did not guess. They marked them as unknown and wrote down every change they made, so others could check their work.",
        "Now the chart showed the real story. Clean data leads to trustworthy results, because even the smartest program gives wrong answers when the data has errors.",
    ],
    art=[
        svg(table(40, 80, MESSY, [(2, 0), (3, 2), (4, 1), (5, 2)], 100, 40), arrow(360, 200, 420, 200, "#3aa55c"), table(440, 100, CLEAN, (), 80, 36), bg=GREEN),
        svg(room(), laptop(220, 320, w=280, inner=rect(0, 0, 260, 152, "#ffffff", INK, 0, 0) + text(130, 50, "Pet Survey", 24, INK) + text(130, 100, "140 answers", 22, "#2e7d32")),
            aya(500), noah(590), bg=GREEN, ground=FLOOR),
        svg(table(60, 80, MESSY[:3], [(1, 0), (2, 0)]), text(230, 260, "duplicates", 30, "#c0392b"), aya(560), bg=GREEN),
        svg(rect(80, 140, 160, 70, "#ffffff", INK, 3, 10), text(160, 185, "Dog", 30, INK), rect(300, 140, 160, 70, "#ffffff", INK, 3, 10), text(380, 185, "dog", 30, INK),
            text(270, 290, "two different answers?", 28, "#c0392b"), noah(600), bg=GREEN),
        svg(table(60, 80, MESSY, [(3, 2), (4, 1), (5, 2)]), text(470, 120, "eleven?", 26, "#c0392b"), text(470, 220, "missing", 26, "#c0392b"), text(470, 300, "112?", 26, "#c0392b"), bg=GREEN),
        svg(card(40, 70, 330, 280, "cleaning", ["remove duplicates", "use one format", "fix impossible", "values"], "#c8f0c8"), table(420, 100, CLEAN, (), 80, 36), bg=GREEN),
        svg(table(60, 80, CLEAN), card(440, 80, 230, 220, "change log", ["removed 1 copy", "eleven to 11", "blank to ?"], "#fde8b8", 18), bg=GREEN),
        svg(bars(110, 330, [6, 4, 2], w=80, gap=40, unit=30, labels=["dog", "cat", "fish"]), text(240, 70, "the real story", 30, "#2e7d32"), aya(560), noah(640), bg=GREEN),
    ],
    comprehension=[
        Q("What was Aya and Noah's survey about?", "pets", "lunch", "sports", 1, LOOK(1),
          "Aya and Noah ran an online survey about pets."),
        Q("Why were duplicate rows a problem?", "they would count some students two times", "they made the table look much too colorful", "they deleted all of the other answers", 2, LOOK(2),
          "Students who answered twice would be counted two times."),
        Q("Why are Dog and dog a problem for a computer?", "it treats them as two different answers", "it cannot read any capital letters at all", "it thinks both words mean the word cat", 3, LOOK(3),
          "A computer treats Dog and dog as two different answers unless you make them the same."),
        Q("What did they do with missing answers?", "marked them as unknown", "guessed what they were", "deleted the whole table", 6, LOOK(6),
          "For missing answers, they did not guess. They marked them as unknown."),
        Q("What is the big idea of this story?", "Clean data leads to results you can trust", "Online surveys never have any problems", "Charts are better without any data at all", 7, LAST,
          "Clean data leads to trustworthy results."),
    ],
    grammar=[
        Q("‘Now they could make a chart, or so they ___.’", "thought", "thinked", "thinks", 1, "This tells about the past, and it changes spelling.",
          "Thought is the past form of think, and or so they thought shows they were wrong.",
          T("<b>Think</b> becomes <b>thought</b> in the past, not thinked. <b>Or so they thought</b> hints that someone was wrong.", "<b>think</b> 的过去式是 <b>thought</b>，不是 thinked。<b>or so they thought</b> 他们原本是这么以为的，暗示后来发现想错了。")),
        Q("‘A computer treats those as two answers ___ you make them the same.’", "unless", "although", "whether", 3, "This word means except if.",
          "Unless means except if, so they stay different except if you fix them.",
          T("<b>Unless</b> means except if, like different <b>unless</b> you make them the same.", "<b>unless</b> 除非，比如 different <b>unless</b> you make them the same，除非把它们改成一样，否则就算两个不同的答案。")),
        Q("‘Even the smartest program gives wrong answers ___ the data has errors.’", "when", "what", "which", 7, "This word tells under what condition.",
          "When tells the condition, the answers are wrong if the data has errors.",
          T("<b>When</b> can tell the condition for a result, like wrong <b>when</b> the data has errors.", "<b>when</b> 可以表示条件，比如 wrong <b>when</b> the data has errors，数据有错时结果就会错。")),
    ],
    vocabulary=[
        Q("What is a duplicate?", "an exact copy of something", "a chart with two colors", "a pet with two different names", 2, LOOK(2),
          "A duplicate is an exact copy, like a student who answered twice."),
        Q("What does format mean here?", "the way data is written", "the size of a laptop", "a kind of school form", 4, LOOK(4),
          "Ages were in different formats, like 11 and eleven, so format means the way data is written."),
        Q("What does trustworthy mean?", "able to be believed", "very hard to read", "made only of numbers", 7, LAST,
          "Trustworthy results can be believed, because the data is clean."),
    ],
)


# ---------------------------------------------------------------- 3  Unit 3: trends in big data
def line_chart(x, y, w, h, vals, color="#4a90d9", labels=None, mx=None):
    mx = mx or max(vals)
    s = line(x, y + h, x + w, y + h, INK, 3) + line(x, y, x, y + h, INK, 3)
    pts = [(x + 10 + i * (w - 20) // (len(vals) - 1), y + h - v * (h - 10) // mx) for i, v in enumerate(vals)]
    s += '<polyline points="%s" fill="none" stroke="%s" stroke-width="5" stroke-linejoin="round"/>' % (" ".join("%d,%d" % p for p in pts), color)
    s += "".join(circle(px, py, 5, color, INK, 1.5) for px, py in pts)
    if labels:
        s += "".join(text(pts[i][0], y + h + 24, t, 16, INK) for i, t in enumerate(labels))
    return s


def dots_cloud(x, y, w, h, n=120):
    import random
    r = random.Random(7)
    return "".join(circle(x + r.randint(0, w), y + r.randint(0, h), 3, r.choice(["#4a90d9", "#f26b5b", "#3aa55c", "#f4b942"]), "none", 0) for _ in range(n))


MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]
FLU = [9, 10, 7, 4, 2, 1, 1, 1, 2, 4, 7, 9]
SUN = [3, 4, 6, 9, 11, 13, 14, 13, 10, 7, 4, 3]
kai = lambda x=580: person(x, "#9a6ad0", "#2c2933", False, "#c98d5c")
zara = lambda x=660: grown(x, "#4f8a8b", "#2c2933", True, "#8a5a3a")
BOOKS["finding-trends-in-big-data"] = dict(
    title="Finding Trends in Big Data", subtitle="Patterns Hidden in Millions of Records", after="cleaning-messy-data", unit=3,
    focus=["big", "data", "trend", "correlation", "cause", "sample", "patterns"],
    pages=[
        "Kai's aunt Zara is a data scientist at a health department. Every day, her team receives millions of records from clinics, pharmacies, and weather stations.",
        "‘That is big data,’ Zara said. ‘It is far too much for a person to read, so we use computers to sort it and look for patterns.’",
        "A trend is a pattern that shows a change over time. When Zara's team graphed flu cases by month, the line rose every winter and fell every summer.",
        "They also noticed that sunscreen sales and ice cream sales rose together. That is a correlation, which means two things change at the same time.",
        "‘But a correlation is not proof of cause,’ Zara warned. ‘Ice cream does not cause sunburns. Hot, sunny weather makes both go up.’",
        "Big data can also mislead. If most records come from one city, the sample does not show the whole state, and the trend might be wrong.",
        "Big data helps people spot patterns that guide smart choices, like when to plan flu shots. Asking careful questions keeps those choices honest.",
    ],
    art=[
        svg(dots_cloud(30, 60, 260, 260), arrow(310, 190, 370, 190, "#4a90d9"), line_chart(390, 80, 280, 220, FLU), text(530, 60, "a trend", 26, "#2e7d32"), bg=LILAC),
        svg(room(), server(120, 380, 220), server(220, 380, 220), text(380, 120, "millions of records", 28, "#5b3fc4"), kai(470), zara(580), bg=LILAC, ground=FLOOR),
        svg(dots_cloud(40, 60, 380, 280, 260), monitor(530, 300, inner=line_chart(10, 10, 140, 80, FLU), w=180), zara(670), bg=LILAC),
        svg(line_chart(60, 70, 520, 260, FLU, "#d9453c", MONTHS), text(320, 50, "flu cases by month", 26, INK), text(110, 400, "winter", 22, "#4a90d9"), text(330, 400, "summer", 22, "#f4b942"), bg=LILAC),
        svg(line_chart(60, 80, 520, 240, SUN, "#f4b942", MONTHS), line_chart(60, 80, 520, 240, [s - 1 for s in SUN], "#e65a7a", None, 14),
            text(200, 60, "sunscreen", 24, "#d99a00"), text(420, 60, "ice cream", 24, "#c0392b"), text(320, 410, "they rise together", 26, "#5b3fc4"), bg=LILAC),
        svg(sun(350, 130, 50), arrow(300, 190, 180, 290, "#4a90d9"), arrow(400, 190, 520, 290, "#4a90d9"), text(160, 330, "sunscreen", 26, INK), text(540, 330, "ice cream", 26, INK),
            text(350, 420, "hot weather is the cause", 28, "#2e7d32"), bg=LILAC),
        svg(rect(80, 80, 420, 300, "#e6f2d8", INK, 3, 20) + "".join(circle(160 + (i % 6) * 12, 160 + (i // 6) * 12, 4, "#d9453c", "none", 0) for i in range(36))
            + "".join(circle(300 + (i % 3) * 60, 260 + (i // 3) * 40, 4, "#d9453c", "none", 0) for i in range(3)), text(290, 60, "where the records came from", 24, INK),
            text(220, 260, "one city", 22, INK), kai(620), bg=LILAC),
        svg(card(40, 70, 330, 290, "ask", ["Is it a trend?", "Is it a cause?", "Is the sample", "fair?"], "#fde8b8"), kai(500), zara(610), bg=LILAC),
    ],
    comprehension=[
        Q("Where does Zara work?", "at a health department", "at a big ice cream shop", "at a weather station", 1, LOOK(1),
          "Kai's aunt Zara is a data scientist at a health department."),
        Q("Why do they use computers for big data?", "it is far too much for a person to read", "computers really like reading about the flu", "people are not allowed to look at data", 2, LOOK(2),
          "Big data is far too much for a person to read, so they use computers."),
        Q("What trend did the flu graph show?", "cases rose in winter and fell in summer", "cases stayed the same every single month", "cases only rose in the hot summer months", 3, LOOK(3),
          "The line rose every winter and fell every summer."),
        Q("What makes sunscreen and ice cream sales go up?", "hot, sunny weather", "eating lots of ice cream", "using sunscreen", 5, LOOK(5),
          "Hot, sunny weather makes both go up."),
        Q("What is the big idea of this story?", "Big data shows patterns, but people must ask careful questions", "Any two things that rise together must always cause each other", "Data from one city always shows the whole state exactly", 7, LAST,
          "Big data helps people spot patterns, and careful questions keep choices honest."),
    ],
    grammar=[
        Q("‘It is far ___ much for a person to read.’", "too", "to", "two", 2, "This word means more than is okay.",
          "Too much means more than a person can handle.",
          T("<b>Too</b> before a describing word means more than is okay, like <b>too</b> much.", "<b>too</b> 放在形容词前表示太……了，比如 <b>too</b> much，太多了。")),
        Q("‘A correlation is not proof ___ cause.’", "of", "off", "at", 5, "This small word joins proof and cause.",
          "Proof of cause means evidence that one thing makes another happen.",
          T("We say <b>proof of</b> something, like <b>proof of</b> cause.", "固定说法是 <b>proof of</b> 某事，比如 <b>proof of</b> cause，是……的证据。")),
        Q("‘If most records come from one city, the trend ___ be wrong.’", "might", "must", "should", 6, "This word shows it is possible but not certain.",
          "Might shows the trend could be wrong, but it is not certain.",
          T("<b>Might</b> shows something is possible but not certain.", "<b>might</b> 可能，表示有可能但不确定。")),
    ],
    vocabulary=[
        Q("What is a trend?", "a pattern that shows change over time", "a single number in a very long list", "a kind of map of a big city", 3, LOOK(3),
          "A trend is a pattern that shows a change over time."),
        Q("What is a correlation?", "two things changing at the same time", "one thing that causes another thing", "a graph that has no lines or dots on it at all", 4, LOOK(4),
          "A correlation means two things change at the same time."),
        Q("What is a sample?", "the part of a group that data comes from", "a free snack you try at a store", "a song that is played at the start of a show", 6, LOOK(6),
          "A sample is the part of a group the data comes from, and it should show the whole group."),
    ],
)
