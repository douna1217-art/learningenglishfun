"""Grade 4 Computer Science, batch 1: four books so every Grade 4 unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_g4_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, text, circle, rect, poly, line, row
from cs_art import (tablet, laptop, monitor, phone, router, waves, wire, house, desk, sun, tree, robot, check_mark, cross, arrow,
                    server, cloud, bubble, chip, gear, bars, INK)

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "your-digital-footprint"
GRADE, BAND, MINUTES = "Grade 4", "Fluent Reader", "10 min"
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


def flow(x, y, labels, colors=("#bfe3ff", "#f4d35e", "#c8f0c8", "#fbd0c8"), w=150, gap=40):
    s = ""
    for i, t in enumerate(labels):
        s += rect(x + i * (w + gap), y, w, 70, colors[i % len(colors)], INK, 3, 12) + text(x + i * (w + gap) + w // 2, y + 44, t, 22, INK)
        if i:
            s += arrow(x + i * (w + gap) - gap + 4, y + 35, x + i * (w + gap) - 4, y + 35, INK, 4)
    return s


# ---------------------------------------------------------------- 1  Unit 1: sensors and actuators
def plant(x, y, droop=False):
    st = '<path d="M%d,%d q%d,-60 %d,-90" fill="none" stroke="#3aa55c" stroke-width="7"/>' % (x, y - 40, 30 if droop else 0, 50 if droop else 0)
    lx, ly = (x + 50, y - 120) if droop else (x, y - 140)
    leaves = circle(lx - 22, ly + 30, 18, "#6cbf5c", INK, 2) + circle(lx + 22, ly + 30, 18, "#6cbf5c", INK, 2) + circle(lx, ly, 22, "#6cbf5c", INK, 2)
    return '<path d="M%d,%d l12,60 l56,0 l12,-60z" fill="#c97a5a" stroke="%s" stroke-width="3"/>' % (x - 40, y - 40, INK) + st + leaves


def probe(x, y):
    return rect(x - 8, y - 70, 16, 70, "#9aa3b5", INK, 2.5, 4) + rect(x - 18, y - 96, 36, 30, "#3d4254", INK, 2.5, 6) + circle(x, y - 81, 5, "#4fc26b", INK, 1.5)


def pump(x, y, on=False):
    s = rect(x - 40, y - 60, 80, 60, "#4a90d9", INK, 3, 10) + text(x, y - 22, "pump", 18, "#ffffff") + wire([(x, y - 60), (x, y - 110), (x - 90, y - 110), (x - 90, y - 90)], "#4a90d9", 7)
    if on:
        s += "".join(circle(x - 90 + dx, y - 70 + dy, 5, "#4fc6e8", "#4a90d9", 1.5) for dx, dy in [(0, 0), (-6, 16), (6, 26)])
    return s


def microbit(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-60, -46, 120, 92, "#2f3342", INK, 3, 10)
            + "".join(rect(-30 + c * 13, -30 + r * 13, 8, 8, "#f26b5b", "#f26b5b", 0, 1) for r in range(5) for c in range(5) if (r + c) % 2 == 0)
            + circle(-46, 0, 8, "#9aa3b5", INK, 2) + circle(46, 0, 8, "#9aa3b5", INK, 2) + "</g>")


def fan(x, y, spin=True):
    blades = "".join('<ellipse cx="%d" cy="%d" rx="12" ry="34" fill="#9fd3ef" stroke="%s" stroke-width="2" transform="rotate(%d %d %d)"/>' % (x, y - 32, INK, a, x, y) for a in (0, 120, 240))
    return line(x, y, x, y + 90, INK, 6) + rect(x - 40, y + 86, 80, 14, "#9aa3b5", INK, 2.5, 4) + blades + circle(x, y, 10, "#3d4254", INK, 2)


nia = lambda x=560: person(x, "#3aa06a", "#2c2933", True, "#8a5a3a")
kev = lambda x=640: person(x, "#f4b942", "#5b3a1e")
BOOKS["sensors-and-actuators"] = dict(
    title="Sensors and Actuators", subtitle="How Machines Sense and Act", after="inside-the-computer-cpu-memory-storage", unit=1,
    focus=["sensor", "actuator", "input", "output", "program", "moisture", "measures", "automatic"],
    pages=[
        "Nia's class plant kept drooping over spring break because nobody was there to water it. Nia and Kev decided to build a helper.",
        "Their plan used a tiny computer, a soil sensor, and a water pump. A sensor measures something in the world and sends that data to a computer.",
        "The soil sensor measured moisture, or how wet the soil was. That reading was the input to the computer.",
        "Next, they wrote a program with a rule. If the soil is too dry, turn the pump on. If the soil is wet enough, turn it off.",
        "The pump is an actuator. An actuator is a part that makes something happen in the world, like moving, lighting up, or making a sound.",
        "When they tested it, the dry soil made the computer switch the pump on. Water flowed, and the plant perked up. The output worked!",
        "Many machines work this way. Sensors gather input, a program decides, and actuators act. That is how automatic doors, thermostats, and robots work.",
    ],
    art=[
        svg(plant(170, 400), probe(260, 400), microbit(400, 220), pump(560, 400, True), wire([(260, 304), (330, 240)], "#3d4254", 4), wire([(470, 220), (560, 340)], "#3d4254", 4),
            text(350, 80, "sense, decide, act", 30, "#5b3fc4"), bg=GREEN),
        svg(room(), desk(260, 300, 320), plant(260, 300, True), text(260, 80, "Who will water it?", 30, "#c0392b"), nia(530), kev(620), bg=GREEN, ground=FLOOR),
        svg(card(40, 80, 200, 220, "parts", ["tiny computer", "soil sensor", "water pump"]), microbit(340, 200), probe(470, 320), pump(600, 340), bg=GREEN),
        svg(plant(170, 400, True), probe(280, 400), wire([(280, 304), (360, 240)], "#3d4254", 4), microbit(440, 220), text(440, 120, "moisture 12", 26, "#c0392b"),
            text(280, 440, "input", 26, "#2e7d32"), bg=GREEN),
        svg(card(60, 60, 440, 240, "program", ["if soil is too dry", "turn pump on", "if soil is wet enough", "turn pump off"], "#fde8b8"), nia(600), bg=GREEN),
        svg(pump(260, 380, True), fan(470, 230), circle(620, 200, 30, "#ffd23f", INK, 3) + line(620, 230, 620, 290, INK, 5), text(360, 80, "actuators make things happen", 28, "#5b3fc4"), bg=GREEN),
        svg(plant(170, 400), probe(260, 400), microbit(400, 220), pump(560, 400, True), text(400, 110, "output!", 32, "#2e7d32"), wire([(470, 220), (560, 340)], "#3d4254", 4),
            nia(640), bg=GREEN),
        svg(flow(20, 160, ["sensor", "program", "actuator"], w=180, gap=50), text(115, 290, "input", 26, "#2e7d32"), text(345, 290, "decide", 26, "#5b3fc4"),
            text(575, 290, "output", 26, "#c0392b"), bg=GREEN),
    ],
    comprehension=[
        Q("Why did the class plant droop?", "nobody was there to water it", "it got too much sun at school", "someone put it in the freezer", 1, LOOK(1),
          "The plant kept drooping over spring break because nobody was there to water it."),
        Q("What did the soil sensor measure?", "how wet the soil was", "how tall the plant grew", "how loud the room was", 3, LOOK(3),
          "The soil sensor measured moisture, or how wet the soil was."),
        Q("What did the program tell the pump to do when the soil was dry?", "turn on", "turn off", "beep twice", 4, LOOK(4),
          "The rule said, if the soil is too dry, turn the pump on."),
        Q("Why is the pump called an actuator?", "it makes something happen in the world", "it measures how wet the soil is", "it stores the program in its memory", 5, LOOK(5),
          "An actuator is a part that makes something happen in the world."),
        Q("What is the big idea of this story?", "Sensors gather input, programs decide, and actuators act", "Plants grow best when nobody takes care of them", "A water pump can think and decide by itself", 7, LAST,
          "Sensors gather input, a program decides, and actuators act."),
    ],
    grammar=[
        Q("‘___ the soil is too dry, turn the pump on.’", "If", "But", "Or", 4, "This word starts a condition.",
          "If starts a condition, something that must be true before the action happens.",
          T("<b>If</b> starts a condition, like <b>if</b> the soil is dry, turn the pump on.", "<b>if</b> 如果，引出条件，比如 <b>if</b> the soil is dry, turn the pump on，如果土太干，就打开水泵。")),
        Q("‘The plant ___ drooping over spring break.’", "kept", "keeped", "keeps", 1, "Keep has a special past form.",
          "Kept is the past form of keep, so the plant kept drooping.",
          T("<b>Keep</b> becomes <b>kept</b> in the past, not keeped. <b>Kept</b> plus an ing word means it went on and on.", "<b>keep</b> 的过去式是 <b>kept</b>，不是 keeped。<b>kept</b> 后面加 -ing 形式，表示一直在做某事。")),
        Q("‘Sensors gather input, a program decides, ___ actuators act.’", "and", "or", "but", 7, "This word joins the last part of a list.",
          "And joins the last part of the list of three steps.",
          T("In a list of three, put <b>and</b> before the last one.", "列举三项时，在最后一项前面加 <b>and</b>。")),
    ],
    vocabulary=[
        Q("What is moisture?", "how wet something is", "how hot the sun is", "how big the flower pot is", 3, LOOK(3),
          "Moisture means how wet something is, like the soil."),
        Q("What does measure mean?", "find out how much of something there is", "throw away something you do not need", "paint a picture of a pretty plant in a pot", 2, LOOK(2),
          "To measure means to find out how much of something there is, and a sensor measures."),
        Q("What does automatic mean?", "working by itself without a person", "broken and needing a brand new part", "very slow and very quiet", 7, LAST,
          "Automatic means working by itself, like automatic doors."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 1: press a key
def keyboard(x, y, hi=None):
    s = rect(x, y, 380, 130, "#3d4254", INK, 3, 12)
    for r in range(3):
        for c in range(10):
            k = (r, c)
            s += rect(x + 12 + c * 36, y + 12 + r * 38, 30, 30, "#f4b942" if k == hi else "#e6e9f2", INK, 1.5, 5)
    if hi:
        s += text(x + 27 + hi[1] * 36, y + 34 + hi[0] * 38, "H", 18, INK)
    return s


def bits(x, y, t="01001000", size=26):
    return "".join(rect(x + i * (size + 6), y, size, size + 8, "#fff6d8", INK, 2, 4) + text(x + i * (size + 6) + size // 2, y + size, b, size - 4, INK) for i, b in enumerate(t))


sam = lambda x=580: person(x, "#4a90d9", "#2c2933", False, "#c98d5c")
BOOKS["what-happens-when-you-press-a-key"] = dict(
    title="What Happens When You Press a Key", subtitle="Input, Processing, Output", after="sensors-and-actuators", unit=1,
    focus=["keyboard", "signal", "binary", "processor", "memory", "screen", "pixels", "instant"],
    pages=[
        "Sam held down the Shift key and pressed H to start typing his name. The letter appeared on the screen in a flash. But a lot happened in that blink of an eye.",
        "Under each key is a small switch. When Sam pressed H, the switch closed and the keyboard sent a signal down the cable to the computer.",
        "The computer does not understand letters the way we do. It turns the signal into a code made of zeros and ones, called binary.",
        "The processor, the computer's brain, read the code and followed instructions in a program. It figured out that Sam wanted a capital H.",
        "The letter was stored in memory, so the program would remember it as Sam kept typing the rest of his name.",
        "Then the computer told the screen which tiny dots, or pixels, to light up. The pixels made the shape of the letter H.",
        "Input, processing, memory, and output all worked together in less than a second. It only seems instant because computers are so fast.",
    ],
    art=[
        svg(flow(20, 120, ["key", "signal", "processor", "screen"], w=140, gap=34), keyboard(150, 290, (1, 5)), sam(620), bg=BLUE),
        svg(room(), desk(300, 330, 400), keyboard(110, 260, (1, 5)), monitor(560, 260, inner=rect(0, 0, 130, 82, "#ffffff", INK, 0, 0) + text(30, 50, "H", 34, INK), w=150),
            text(300, 90, "in a flash", 30, "#c0392b"), bg=BLUE, ground=FLOOR),
        svg(rect(120, 120, 160, 160, "#f4b942", INK, 3, 16) + text(200, 220, "H", 70, INK), line(200, 290, 200, 360, INK, 4) + rect(170, 360, 60, 20, "#9aa3b5", INK, 2, 3),
            text(200, 410, "switch", 24, INK), wire([(300, 370), (440, 370), (440, 250), (560, 250)], "#3d4254", 6), text(500, 220, "signal", 26, "#c0392b"), bg=BLUE),
        svg(text(140, 220, "H", 110, INK), arrow(220, 190, 290, 190, "#4a90d9"), bits(310, 170), text(440, 280, "binary", 30, "#c0392b"), bg=BLUE),
        svg(chip(250, 250, 2.0, "CPU"), bits(100, 410, "01001000", 20), text(500, 180, "capital H!", 32, "#2e7d32"), bubble(420, 60, 240, 60, "Follow the program", 20), bg=BLUE),
        svg(rect(80, 120, 520, 220, "#ffffff", INK, 3, 10) + "".join(rect(100 + i * 60, 160, 50, 50, "#c8f0c8" if i < 3 else "#f4f6fb", INK, 2, 4)
            + text(125 + i * 60, 194, "Sam"[i] if i < 3 else "", 24, INK) for i in range(8)), text(340, 290, "memory", 30, "#5b3fc4"), bg=BLUE),
        svg("".join(rect(160 + c * 34, 90 + r * 34, 30, 30, INK if c in (0, 4) or r == 3 else "#f4f6fb", "#c8ccd6", 1, 2) for r in range(7) for c in range(5)),
            text(500, 200, "pixels", 32, "#c0392b"), sam(560), bg=BLUE),
        svg(flow(20, 160, ["input", "processing", "output"], w=180, gap=50), text(345, 320, "less than a second", 30, "#5b3fc4"), bg=BLUE),
    ],
    comprehension=[
        Q("What letter did Sam type first?", "H", "S", "A", 1, LOOK(1),
          "Sam pressed H to start typing his name."),
        Q("What is under each key?", "a small switch", "a tiny light bulb", "a drop of glue", 2, LOOK(2),
          "Under each key is a small switch."),
        Q("What is binary?", "a code made of zeros and ones", "a kind of keyboard cable", "a picture made of colors", 3, LOOK(3),
          "Binary is a code made of zeros and ones."),
        Q("What does the screen light up to show the letter?", "tiny dots called pixels", "small switches under keys", "long cables and wires", 6, LOOK(6),
          "The computer told the screen which tiny dots, or pixels, to light up."),
        Q("What is the big idea of this story?", "Many parts work together very fast when you press a key", "Keyboards only work when you type capital letters", "The screen can think by itself without a processor", 7, LAST,
          "Input, processing, memory, and output all worked together in less than a second."),
    ],
    grammar=[
        Q("‘The processor ___ out that Sam wanted a capital H.’", "figured", "figures", "figuring", 4, "This happened in the past.",
          "Figured is the past form, and figure out means understand.",
          T("<b>Figure out</b> means understand or solve. In the past, say <b>figured out</b>.", "<b>figure out</b> 弄明白、想出来。说过去的事用 <b>figured out</b>。")),
        Q("‘It only seems instant ___ computers are so fast.’", "because", "although", "unless", 7, "This word gives the reason.",
          "Because gives the reason it seems instant, the computer is fast.",
          T("<b>Because</b> tells the reason for something, like it seems instant <b>because</b> computers are fast.", "<b>because</b> 因为，用来说原因，比如 it seems instant <b>because</b> computers are fast，看起来一瞬间就完成，是因为电脑太快了。")),
        Q("‘The letter was ___ in memory.’", "stored", "store", "stores", 5, "This sentence uses was plus a past form.",
          "Was stored tells us something was done to the letter.",
          T("Use <b>was</b> plus a past form to tell what was done to something, like the letter <b>was stored</b>.", "<b>was</b> 加动词过去分词，表示某物被怎么样了，比如 the letter <b>was stored</b>，这个字母被存了起来。")),
    ],
    vocabulary=[
        Q("What is a signal in this story?", "a message sent along a cable", "a red light on a busy street", "a wave you give to a friend", 2, LOOK(2),
          "A signal is a message the keyboard sent down the cable."),
        Q("What is the processor?", "the part that follows program instructions", "the cable that joins the keyboard to the computer", "the glass on the front of the screen", 4, LOOK(4),
          "The processor is the computer's brain that follows instructions in a program."),
        Q("What does instant mean?", "happening right away", "taking all day long", "very loud and bright", 7, LAST,
          "Instant means happening right away, with no wait you can notice."),
    ],
)


# ---------------------------------------------------------------- 3  Unit 6: voice assistants
def speaker(x, y, s=1.0, talk=False):
    g = '<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-34, -50, 68, 100, "#5b6478", INK, 3, 30) + rect(-30, -46, 60, 12, "#4fc6e8", INK, 1.5, 6) + "</g>"
    return g + (waves(x + 60 * s, y - 10, 2, "#4fc6e8") if talk else "")


def soundwave(x, y, w=260, amp=40):
    import math
    pts = " ".join("%d,%d" % (x + i * 4, y + amp * math.sin(i * .5) * math.sin(i * .06)) for i in range(w // 4))
    return '<polyline points="%s" fill="none" stroke="#4a90d9" stroke-width="4"/>' % pts


lena = lambda x=600: person(x, "#e65a7a", "#c9a06a", True)
BOOKS["how-voice-assistants-understand-you"] = dict(
    title="How Voice Assistants Understand You", subtitle="From Sound to Answer", after="how-recommendations-work", unit=6,
    focus=["wake", "word", "sound", "speech", "meaning", "answer", "trained", "accents"],
    pages=[
        "Lena said, ‘Hey Helper, how far away is the moon?’ A moment later the speaker answered. How did it understand her?",
        "First, the speaker is always listening for just one thing, its wake word. When it hears ‘Hey Helper,’ it starts recording.",
        "Lena's voice reached the microphone as sound waves. The computer turned those waves into numbers it could work with.",
        "Next, a speech model turned the sounds into words. It was trained on thousands of hours of people talking, so it learned which sounds make which words.",
        "Then another part of the AI worked out the meaning. It noticed the words how far and moon and understood that Lena wanted a distance.",
        "The assistant looked up the answer, turned it into speech, and said, ‘The moon is about 239,000 miles away.’",
        "Voice assistants are helpful, but they can mishear words, struggle with some accents, and record what you say. Use them wisely and check important answers.",
    ],
    art=[
        svg(speaker(240, 260, 1.6, True), bubble(340, 70, 300, 70, "How far away is the moon?", 20), circle(600, 90, 46, "#f4f0d8", INK, 3) + circle(585, 80, 9, "#d8d0b0", INK, 1.5) + circle(615, 105, 6, "#d8d0b0", INK, 1.5), lena(620), bg=LILAC),
        svg(room(), speaker(200, 300, 1.4), bubble(250, 90, 280, 70, "Hey Helper, how far...", 20), lena(560), bg=LILAC, ground=FLOOR),
        svg(speaker(150, 280, 1.4, True), text(400, 120, "wake word", 30, "#c0392b"), bubble(300, 160, 220, 60, "Hey Helper", 24), circle(560, 300, 14, "#f26b5b", INK, 2), text(600, 308, "rec", 22, INK, "start"), bg=LILAC),
        svg(soundwave(60, 200, 300, 60), arrow(380, 200, 440, 200, "#4a90d9"), text(560, 180, "48 13 92", 30, INK), text(560, 230, "75 06 31", 30, INK), text(330, 340, "sound becomes numbers", 28, "#5b3fc4"), bg=LILAC),
        svg(soundwave(40, 180, 240, 40), arrow(300, 180, 360, 180, "#4a90d9"), rect(380, 140, 280, 80, "#ffffff", INK, 3, 10),
            text(520, 190, "how far away moon", 22, INK), robot(200, 420, s=.9), text(450, 330, "trained on lots of talking", 24, "#5b3fc4"), bg=LILAC),
        svg(rect(60, 100, 300, 80, "#ffffff", INK, 3, 10), text(210, 150, "how far ... moon", 24, INK).replace("...", "and"), arrow(380, 140, 440, 140, "#4a90d9"),
            rect(460, 100, 200, 80, "#c8f0c8", INK, 3, 10), text(560, 150, "distance?", 24, INK), circle(560, 320, 46, "#f4f0d8", INK, 3) + circle(545, 310, 9, "#d8d0b0", INK, 1.5) + circle(575, 335, 6, "#d8d0b0", INK, 1.5), text(250, 330, "meaning", 34, "#5b3fc4"), bg=LILAC),
        svg(speaker(200, 280, 1.6, True), bubble(300, 90, 340, 70, "About 239,000 miles!", 22), circle(620, 90, 46, "#f4f0d8", INK, 3) + circle(605, 80, 9, "#d8d0b0", INK, 1.5) + circle(635, 105, 6, "#d8d0b0", INK, 1.5), lena(640), bg=LILAC),
        svg(card(40, 80, 300, 260, "use them wisely", ["may mishear", "accents", "it records", "check answers"], "#fde8b8"), speaker(480, 280, 1.4), lena(620), bg=LILAC),
    ],
    comprehension=[
        Q("What did Lena ask the speaker?", "how far away the moon is", "what time the moon comes out", "how big the moon really is", 1, LOOK(1),
          "Lena said, how far away is the moon?"),
        Q("What does the speaker listen for all the time?", "its wake word", "every song", "loud music", 2, LOOK(2),
          "The speaker is always listening for just one thing, its wake word."),
        Q("What did the computer turn the sound waves into?", "numbers", "colors", "pictures", 3, LOOK(3),
          "The computer turned the sound waves into numbers it could work with."),
        Q("How did the speech model learn which sounds make which words?", "it was trained on thousands of hours of talking", "it read one short book about the moon and stars", "Lena taught it every single word by herself", 4, LOOK(4),
          "It was trained on thousands of hours of people talking."),
        Q("What is the big idea of this story?", "Voice assistants turn sound into meaning but can make mistakes", "Voice assistants always understand every person perfectly", "Speakers know the answers because they visit the moon", 7, LAST,
          "Voice assistants are helpful, but they can mishear words, so use them wisely."),
    ],
    grammar=[
        Q("‘It starts recording ___ it hears the wake word.’", "when", "where", "who", 2, "This word tells at what time.",
          "When tells at what time the recording starts.",
          T("<b>When</b> tells at what time something happens, like it starts <b>when</b> it hears the wake word.", "<b>when</b> 当……的时候，说明事情发生的时间，比如 it starts <b>when</b> it hears the wake word，听到唤醒词时就开始录音。")),
        Q("‘It was trained on thousands of hours of people ___.’", "talking", "talk", "talked", 4, "After people, use the ing form here.",
          "People talking uses the ing form to describe what the people were doing.",
          T("An <b>ing</b> word can describe what people are doing, like hours of people <b>talking</b>.", "动词加 <b>-ing</b> 可以描述人们正在做的事，比如 hours of people <b>talking</b>，好几小时人们说话的录音。")),
        Q("‘They can ___ words.’", "mishear", "dishear", "unhear", 7, "This prefix means wrongly.",
          "The prefix mis means wrongly, so mishear means hear wrongly.",
          T("The prefix <b>mis</b> means wrongly, like <b>mishear</b>, <b>misspell</b>, and <b>misread</b>.", "前缀 <b>mis-</b> 表示错误地，比如 <b>mishear</b> 听错、<b>misspell</b> 拼错、<b>misread</b> 读错。")),
    ],
    vocabulary=[
        Q("What is a wake word?", "a word that tells the assistant to start listening", "a word you say when you get out of bed each morning", "the last word of every answer", 2, LOOK(2),
          "A wake word tells the assistant to start recording, like Hey Helper."),
        Q("What does meaning mean on page 5?", "what the words are about", "how loud the words are", "how fast someone talks to you", 5, LOOK(5),
          "The meaning is what the words are about, like wanting to know a distance."),
        Q("What is an accent?", "the way people from a place say words", "a loud sound from a speaker", "a kind of moon rock from space", 7, LAST,
          "An accent is the way people from a place say words, and some accents are harder for AI."),
    ],
)


# ---------------------------------------------------------------- 4  Unit 7: technology and work
def phone_switchboard(x, y):
    s = rect(x - 90, y - 160, 180, 160, "#8a5a2b", INK, 3, 8)
    for r in range(3):
        for c in range(5):
            s += circle(x - 64 + c * 32, y - 130 + r * 34, 7, INK, INK, 1)
    return s + wire([(x - 64, y - 130), (x - 30, y - 40), (x + 32, y - 96)], "#d9453c", 4)


def tractor(x, y):
    return (rect(x - 70, y - 70, 120, 50, "#3aa55c", INK, 3, 8) + rect(x - 10, y - 120, 60, 54, "#bfe3ff", INK, 3, 6)
            + circle(x - 40, y - 10, 30, INK, INK, 2) + circle(x - 40, y - 10, 12, "#f4b942", INK, 2) + circle(x + 40, y, 40, INK, INK, 2) + circle(x + 40, y, 16, "#f4b942", INK, 2))


def drone(x, y):
    return (rect(x - 40, y - 12, 80, 24, "#9aa3b5", INK, 3, 8) + line(x - 40, y, x - 70, y - 20, INK, 4) + line(x + 40, y, x + 70, y - 20, INK, 4)
            + '<ellipse cx="%d" cy="%d" rx="30" ry="6" fill="#e6e9f2" stroke="%s" stroke-width="2"/>' % (x - 70, y - 24, INK)
            + '<ellipse cx="%d" cy="%d" rx="30" ry="6" fill="#e6e9f2" stroke="%s" stroke-width="2"/>' % (x + 70, y - 24, INK))


jo = lambda x=560: person(x, "#f26b5b", "#2c2933", True, "#c98d5c")
gran = lambda x=650: grown(x, "#b05ab0", "#d8d8d8", True, "#c98d5c")
BOOKS["technology-changes-how-people-work"] = dict(
    title="Technology Changes How People Work", subtitle="Old Jobs, New Jobs, and Skills", after="copyright-and-creative-commons", unit=7,
    focus=["jobs", "operator", "automated", "skills", "farmers", "designers", "changes"],
    pages=[
        "Jo's great-grandmother was a telephone operator. She connected every call by hand, plugging cords into a big board.",
        "Today, computers connect millions of calls automatically. That job almost disappeared, but new jobs appeared, like building and fixing phone networks.",
        "On Jo's uncle's farm, a tractor with GPS steers itself in straight rows. A drone flies over the fields and takes pictures of the crops.",
        "Farmers still decide what to plant and when to harvest, but technology helps them use less water and spot sick plants early.",
        "Some jobs that did not exist when Jo's grandma was young are app designers, video game artists, and people who keep data safe.",
        "When tasks become automated, people often need new skills. Many workers learn throughout their lives, taking classes and trying new tools.",
        "Technology changes how people work, but people bring ideas, care, and teamwork. Being curious and willing to learn is one of the most useful skills of all.",
    ],
    art=[
        svg(phone_switchboard(170, 330), arrow(290, 250, 380, 250, "#4a90d9"), server(500, 360, 200), text(330, 80, "then and now", 30, "#5b3fc4"), bg=SAND),
        svg(room(), phone_switchboard(230, 360), grown(400, "#4a90d9", "#2c2933", True, "#c98d5c"), text(260, 120, "1950", 30, "#c0392b"), bg=SAND, ground=FLOOR),
        svg(server(160, 360, 220), server(260, 360, 220), grown(420, "#f4b942", "#5b3a1e"), text(520, 140, "new jobs", 30, "#2e7d32"), text(520, 190, "build and fix", 24, INK), bg=SAND),
        svg(rect(-90, 330, 880, 210, "#c9b38f", "#c9b38f", 0, 0) + "".join(line(-60, 360 + i * 28, 760, 360 + i * 28, "#6cbf5c", 6) for i in range(5)),
            tractor(260, 360), drone(520, 120), sun(640, 60), bg=BLUE, ground="#c9b38f"),
        svg(rect(-90, 330, 880, 210, "#c9b38f", "#c9b38f", 0, 0), tablet(260, 220, 220, 150, inner=bars(20, 110, [4, 3, 1, 4], unit=20, w=30, gap=14)),
            grown(480, "#3aa06a", "#5b3a1e"), text(260, 90, "sick plants here", 24, "#c0392b"), bg=BLUE, ground="#c9b38f"),
        svg(card(30, 90, 190, 180, "app", ["designer"]), card(250, 90, 190, 180, "game", ["artist"]), card(470, 90, 190, 180, "data", ["keeper"]),
            jo(250), gran(350), bg=SAND),
        svg(room(), laptop(220, 320, w=260, inner=rect(0, 0, 240, 141, "#ffffff", INK, 0, 0) + text(120, 60, "Online class", 22, INK) + text(120, 100, "Learn new skills", 20, "#2e7d32")),
            grown(460, "#4f8a8b"), grown(560, "#e65a7a", "#2c2933", True), bg=SAND, ground=FLOOR),
        svg(text(350, 110, "ideas  care  teamwork", 34, "#5b3fc4"), robot(170, 400, s=1.0), jo(380), gran(470), person(560, "#3aa06a"), bg=SAND),
    ],
    comprehension=[
        Q("What job did Jo's great-grandmother have?", "telephone operator", "farm tractor driver", "video game artist", 1, LOOK(1),
          "Jo's great-grandmother was a telephone operator."),
        Q("What connects most calls today?", "computers", "big boards", "people with cords", 2, LOOK(2),
          "Today, computers connect millions of calls automatically."),
        Q("What does the drone do on the farm?", "takes pictures of the crops", "plants seeds in straight rows", "drives the tractor all day", 3, LOOK(3),
          "A drone flies over the fields and takes pictures of the crops."),
        Q("What do farmers still decide?", "what to plant and when to harvest", "which drone pictures to delete", "how fast the GPS should beep", 4, LOOK(4),
          "Farmers still decide what to plant and when to harvest."),
        Q("What is the big idea of this story?", "Technology changes work, so people keep learning new skills", "Robots will soon do every job and people will rest", "Old jobs were better, so all new tools should be stopped now", 7, LAST,
          "Technology changes how people work, and being willing to learn is a useful skill."),
    ],
    grammar=[
        Q("‘That job almost disappeared, ___ new jobs appeared.’", "but", "or", "nor", 2, "The two parts show a contrast.",
          "But shows a contrast, one job went away while new ones came.",
          T("<b>But</b> shows a contrast between two ideas in one sentence.", "<b>but</b> 但是，表示前后意思有转折。")),
        Q("‘Some jobs ___ not exist when Grandma was young.’", "did", "does", "do", 5, "This tells about the past.",
          "Did not tells about the past, when Grandma was young.",
          T("For the past, use <b>did not</b> plus the base word, like jobs <b>did not exist</b>.", "说过去的否定，用 <b>did not</b> 加动词原形，比如 jobs <b>did not exist</b>，那时还没有这些工作。")),
        Q("‘Many workers learn ___ their lives.’", "throughout", "though", "thorough", 6, "This word means during the whole time.",
          "Throughout means during the whole time, so workers keep learning all their lives.",
          T("<b>Throughout</b> means during the whole time. Do not mix it up with <b>though</b> or <b>thorough</b>.", "<b>throughout</b> 在整个……期间、自始至终，别和 <b>though</b> 虽然、<b>thorough</b> 彻底的弄混。")),
    ],
    vocabulary=[
        Q("What does automated mean?", "done by machines instead of people", "done very slowly by hand with care", "broken and not working", 6, LOOK(6),
          "Automated tasks are done by machines, so people need new skills."),
        Q("What is a skill?", "something you know how to do well", "a tool you buy at a store downtown", "a kind of farm machine", 6, LOOK(6),
          "A skill is something you know how to do well, and workers learn new skills."),
        Q("What does curious mean?", "wanting to know and learn more", "feeling very tired and sleepy at night", "acting rude to others", 7, LAST,
          "Curious means wanting to know and learn more, which is a useful skill."),
    ],
)
