"""Grade 5 Computer Science, batch 1: three books so every Grade 5 unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_g5_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, text, circle, rect, poly, line, row
from cs_art import (tablet, laptop, monitor, phone, router, waves, wire, house, desk, sun, tree, robot, check_mark, cross, arrow,
                    server, cloud, bubble, chip, gear, bars, INK)

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "data-privacy-what-happens-to-your-information"
GRADE, BAND, MINUTES = "Grade 5", "Fluent Reader", "11 min"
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


def chat_screen(w, h, msgs):
    s = rect(0, 0, w, h, "#ffffff", INK, 0, 0)
    for i, (who, t) in enumerate(msgs):
        x = 10 if who == "ai" else w - 10 - min(w - 30, len(t) * 10 + 20)
        ww = min(w - 30, len(t) * 10 + 20)
        s += rect(x, 12 + i * 44, ww, 34, "#e6f2fb" if who == "ai" else "#c8f0c8", INK, 2, 10) + text(x + ww // 2, 35 + i * 44, t, 16, INK, weight=700)
    return s


# ---------------------------------------------------------------- 1  Unit 6: generative AI
def word_choices(x, y, words, probs, pick=0):
    s = ""
    for i, (w, p) in enumerate(zip(words, probs)):
        s += rect(x, y + i * 56, 200, 44, "#c8f0c8" if i == pick else "#ffffff", INK, 2.5, 10) + text(x + 70, y + 30 + i * 56, w, 22, INK)
        s += rect(x + 140, y + 12 + i * 56, int(p * .5), 20, "#4a90d9", INK, 1.5, 4)
    return s


mateo = lambda x=580: person(x, "#4a90d9", "#2c2933", False, "#c98d5c")
priya = lambda x=660: person(x, "#e65a7a", "#2c2933", True, "#a8744a")
BOOKS["how-chatbots-write-sentences"] = dict(
    title="How Chatbots Write Sentences", subtitle="Inside Generative AI", after="training-a-machine-learning-model", unit=6,
    focus=["chatbot", "generative", "predicts", "next", "patterns", "trained", "invent", "verify"],
    pages=[
        "Mateo typed, ‘Write a poem about a sleepy cat,’ and a chatbot wrote six lines in seconds. ‘It must be thinking like a person,’ he said.",
        "His cousin Priya, who studies computer science, laughed. ‘It works very differently. It is a kind of generative AI, which means it generates, or creates, new text.’",
        "‘Before you ever used it, the model was trained on a huge amount of writing from books and websites. It learned patterns in how words usually follow one another.’",
        "‘When you give it a prompt, it predicts the next word that is likely to come. Then it adds that word and predicts the next one, again and again.’",
        "‘Say a sentence begins with the sleepy cat curled up on the. The next word is much more likely to be mat or chair than rocket. Small choices like that build whole sentences.’",
        "‘It does not know facts the way you do,’ Priya said. ‘It is great at sounding right, so it can invent details or sources that are not real.’",
        "Generative AI can help us brainstorm and write, but people should verify facts, give credit, and do their own thinking. The chatbot is a tool, not a brain.",
    ],
    art=[
        svg(laptop(220, 330, w=320, inner=chat_screen(300, 178, [("me", "A poem about a sleepy cat"), ("ai", "The cat curls up on the mat"), ("ai", "and dreams of fish")])),
            mateo(540), priya(630), bg=LILAC),
        svg(room(), laptop(230, 330, w=300, inner=chat_screen(280, 166, [("me", "Write a cat poem"), ("ai", "Six lines, done!")])), bubble(330, 70, 300, 60, "Is it thinking?", 24),
            mateo(560), bg=LILAC, ground=FLOOR),
        svg(room(), text(230, 110, "generative AI", 36, "#5b3fc4"), text(230, 170, "generates new text", 28, INK), mateo(470), grown(580, "#e65a7a", "#2c2933", True, "#a8744a"), bg=LILAC, ground=FLOOR),
        svg("".join(rect(50 + (i % 5) * 70, 110 + (i // 5) * 80, 56, 70, c, INK, 2.5, 4) for i, c in enumerate(["#d9534f", "#4a90d9", "#3aa55c", "#f4b942", "#9a6ad0"] * 2)),
            arrow(420, 200, 480, 200, "#4a90d9"), robot(570, 330, s=1.1), text(330, 330, "learns word patterns", 28, "#5b3fc4"), bg=LILAC),
        svg(rect(40, 90, 380, 60, "#ffffff", INK, 3, 10), text(230, 128, "The sleepy cat curled ...", 22, INK).replace(" ...", ""),
            word_choices(80, 190, ["up", "down", "pizza"], [300, 120, 10]), text(540, 250, "predict the next word", 24, "#5b3fc4"), robot(560, 400, s=.9), bg=LILAC),
        svg(rect(40, 90, 440, 60, "#ffffff", INK, 3, 10), text(260, 128, "curled up on the", 22, INK), word_choices(80, 190, ["mat", "chair", "rocket"], [280, 200, 8]),
            text(560, 160, "likely", 28, "#2e7d32"), text(560, 300, "unlikely", 28, "#c0392b"), bg=LILAC),
        svg(laptop(230, 330, w=320, inner=chat_screen(300, 178, [("me", "Who wrote this fact?"), ("ai", "Dr. Fake, 1999"), ("ai", "sounds right")])), cross(440, 150),
            text(560, 120, "made up!", 30, "#c0392b"), priya(620), bg=LILAC),
        svg(card(40, 70, 320, 290, "people still", ["verify facts", "give credit", "do their own", "thinking"], "#fde8b8"), robot(480, 380, s=1.0), mateo(600), bg=LILAC),
    ],
    comprehension=[
        Q("What did Mateo ask the chatbot to write?", "a poem about a sleepy cat", "a story about a big rocket", "a song about his cousin", 1, LOOK(1),
          "Mateo typed, write a poem about a sleepy cat."),
        Q("What does generative mean in generative AI?", "it creates new text", "it deletes old files", "it fixes broken laptops", 2, LOOK(2),
          "Generative AI generates, or creates, new text."),
        Q("What was the model trained on?", "a huge amount of writing from books and websites", "a few pictures of cats sleeping on mats", "the voices of people singing their favorite songs", 3, LOOK(3),
          "The model was trained on a huge amount of writing from books and websites."),
        Q("How does the chatbot build a sentence?", "it predicts the next likely word again and again", "it copies one sentence from a single book", "it asks a real person to type every single word", 4, LOOK(4),
          "It predicts the next word that is likely to come, again and again."),
        Q("What is the big idea of this story?", "Chatbots predict words, so people must verify and think for themselves", "Chatbots think and know facts exactly the way people do", "Chatbots can only write poems about sleepy cats and nothing else at all", 7, LAST,
          "Generative AI can help, but people should verify facts and do their own thinking."),
    ],
    grammar=[
        Q("‘It is a kind of generative AI, ___ means it creates new text.’", "which", "who", "whom", 2, "This word tells more about a thing, not a person.",
          "Which adds information about a thing, generative AI.",
          T("Use <b>which</b> to add information about a thing, and <b>who</b> for a person.", "补充说明一样东西时用 <b>which</b>，说明人时用 <b>who</b>。")),
        Q("‘The word mat is much more ___ than the word rocket.’", "likely", "like", "likes", 5, "This word means probably going to happen.",
          "More likely means it has a better chance of coming next.",
          T("<b>Likely</b> means probably going to happen, and <b>more likely</b> compares two chances.", "<b>likely</b> 可能的，<b>more likely</b> 更可能，用来比较两种可能性的大小。")),
        Q("‘The chatbot is a tool, ___ a brain.’", "not", "nor", "no", 7, "This word makes the second part negative.",
          "Not makes the second part negative, a tool and not a brain.",
          T("Use <b>not</b> to show a contrast, like a tool, <b>not</b> a brain.", "用 <b>not</b> 来对比，比如 a tool, <b>not</b> a brain，是工具，不是大脑。")),
    ],
    vocabulary=[
        Q("What does predict mean?", "guess what will come next", "remember what came before", "erase what was written", 4, LOOK(4),
          "To predict means to guess what will come next, like the next word."),
        Q("What does invent mean on page 6?", "make up something that is not real", "find a fact in a trusted book", "share a funny poem with a cousin", 6, LOOK(6),
          "Here invent means make up details or sources that are not real."),
        Q("What does verify mean?", "check that something is true", "type something very fast", "make the laptop screen much brighter", 7, LAST,
          "To verify means to check that something is true."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 7: design for everyone
def appscreen(w, h, big=False, contrast=False, icons=True):
    bg, fg = ("#ffffff", INK) if contrast else ("#f4f6fb", "#b8bcc8")
    s = rect(0, 0, w, h, bg, INK, 0, 0)
    sz = 16 if big else 12
    s += text(w // 2, 30, "Lunch menu", sz, fg)
    for i in range(3):
        s += rect(12, 44 + i * (32 if big else 22), w - 24, 26 if big else 16, "#e6f2fb", "#c8ccd6", 1, 4)
        if icons:
            s += circle(26, 57 + i * (32 if big else 22), 7, ["#f26b5b", "#3aa55c", "#f4b942"][i], INK, 1)
    return s


def persona(x, y, label, face="#f6c99a", shirt="#9a6ad0", extra=""):
    return rect(x - 80, y - 90, 160, 200, "#ffffff", INK, 3, 10) + kid(x, y + 30, shirt, "#2c2933", face, 1.0) + extra + text(x, y + 98, label, 18, INK)


hana = lambda x=560: person(x, "#3aa06a", "#2c2933", True)
leo = lambda x=650: person(x, "#f4b942", "#8a4a1e")
BOOKS["design-for-everyone"] = dict(
    title="Design for Everyone", subtitle="Building Apps People Can Really Use", after="data-privacy-what-happens-to-your-information", unit=7,
    focus=["designers", "users", "feedback", "contrast", "prototype", "test", "include"],
    pages=[
        "Hana and Leo built an app that showed the school lunch menu. It looked great on their laptops, so they were sure everyone would love it.",
        "Then they asked real users to try it. A first grader could not read the tiny words, and a parent using a phone in bright sun could not see the pale gray text.",
        "A student who is colorblind could not tell which meals were vegetarian, because the app used only a green dot. A new student who spoke Spanish was lost.",
        "‘We designed it for people just like us,’ Leo said. Good designers start by asking who will use a product and what those users need.",
        "Hana and Leo made a new prototype. They added bigger text, strong contrast, words next to the colored dots, and a button to switch languages.",
        "They tested it again and listened to the feedback. Each round, they fixed a few problems and asked more people, including people with disabilities.",
        "When designers include many kinds of people from the start, products work better for everyone. Ask, test, listen, and improve.",
    ],
    art=[
        svg(phone(150, 260, inner=appscreen(124, 216, True, True), s=2.2), arrow(260, 260, 330, 260, "#4a90d9"), card(350, 100, 300, 260, "design loop", ["ask", "test", "listen", "improve"], "#fde8b8"), bg=PINK),
        svg(room(), desk(260, 320, 320), laptop(260, 312, w=240, inner=appscreen(220, 130)), text(260, 90, "We love it!", 30, "#2e7d32"), hana(520), leo(610), bg=PINK, ground=FLOOR),
        svg(sun(620, 70), phone(200, 260, inner=appscreen(112, 194), s=2.0), text(380, 150, "too small", 26, "#c0392b"), text(380, 200, "too pale", 26, "#c0392b"),
            kid(500, 410, "#e65a7a", "#2c2933", "#f6c99a", 1.0), grown(600, "#4f8a8b"), bg=PINK),
        svg(row(3, 120, 200, 120, lambda x, y: circle(x, y, 30, "#3aa55c" if x == 120 else "#f26b5b", INK, 3)), text(240, 130, "which is vegetarian?", 26, "#c0392b"),
            row(3, 120, 300, 120, lambda x, y: circle(x, y, 30, "#9a8a5a", INK, 3)), text(240, 380, "what a colorblind user sees", 22, INK), person(600, "#4a90d9"), bg=PINK),
        svg(persona(130, 200, "first grader", shirt="#e65a7a"), persona(330, 200, "parent", shirt="#4f8a8b"), persona(530, 200, "new student", shirt="#f4b942"),
            text(330, 70, "Who will use it?", 30, "#5b3fc4"), bg=PINK),
        svg(phone(200, 250, inner=appscreen(124, 216, True, True), s=2.2), card(360, 90, 300, 280, "prototype 2", ["bigger text", "strong contrast", "words with dots", "Español button"], "#c8f0c8"), bg=PINK),
        svg(room(), phone(160, 260, inner=appscreen(87, 150, True, True), s=1.6), bubble(260, 80, 240, 60, "Now I can read it!", 20),
            kid(330, 410, "#e65a7a", "#2c2933", "#f6c99a", 1.0), hana(480), leo(570), grown(660, "#b05ab0", "#d8d8d8", True), bg=PINK, ground=FLOOR),
        svg(card(40, 70, 300, 290, "for everyone", ["ask", "test", "listen", "improve"], "#fde8b8"), hana(450), leo(540), kid(620, 410, "#e65a7a", "#2c2933", "#f6c99a", 1.0), bg=PINK),
    ],
    comprehension=[
        Q("What did Hana and Leo's app show?", "the school lunch menu", "the bus schedule for the day", "the class spelling list", 1, LOOK(1),
          "Their app showed the school lunch menu."),
        Q("Why could the parent not read the app outside?", "the pale gray text was hard to see in bright sun", "the phone was out of power and would not turn on", "the app only worked on a big laptop screen", 2, LOOK(2),
          "A parent using a phone in bright sun could not see the pale gray text."),
        Q("Why was the green dot a problem?", "a colorblind student could not tell the colors apart", "green is not a color that kids like to see", "the dot was much too big for the small phone screen", 3, LOOK(3),
          "A student who is colorblind could not tell which meals were vegetarian."),
        Q("What do good designers ask first?", "who will use it and what they need", "how to make the app very, very fast", "which color is the prettiest one", 4, LOOK(4),
          "Good designers start by asking who will use a product and what those users need."),
        Q("What is the big idea of this story?", "Include many kinds of people so products work for everyone", "Apps should be designed only for people like the builders", "Testing an app only once is always enough to make it perfect", 7, LAST,
          "When designers include many kinds of people, products work better for everyone."),
    ],
    grammar=[
        Q("‘It looked great, ___ they were sure everyone would love it.’", "so", "yet", "nor", 1, "The second part is a result of the first.",
          "So shows a result, they felt sure because it looked great to them.",
          T("<b>So</b> joins a cause and its result in one sentence.", "<b>so</b> 所以，用来连接原因和结果。")),
        Q("‘They asked more people, ___ people with disabilities.’", "including", "include", "included", 6, "This word means and also, as part of the group.",
          "Including means as part of the group, so people with disabilities were part of it.",
          T("<b>Including</b> adds examples that are part of a group, like more people, <b>including</b> people with disabilities.", "<b>including</b> 包括，用来补充属于这一群体的例子。")),
        Q("‘A student who is colorblind ___ not tell the meals apart.’", "could", "coulds", "cans", 3, "This happened in the past.",
          "Could not is the past form of can not.",
          T("<b>Could</b> is the past form of <b>can</b>, like he <b>could</b> not tell them apart.", "<b>could</b> 是 <b>can</b> 的过去式，比如 he <b>could</b> not tell them apart，他当时分不清。")),
    ],
    vocabulary=[
        Q("What is a prototype?", "an early model you test and improve", "a finished app that never changes", "a lunch you buy at school on Fridays", 5, LOOK(5),
          "A prototype is an early model, like Hana and Leo's new version."),
        Q("What is contrast?", "a big difference that makes things easy to see", "a type of snack on the school lunch menu", "a button that turns the phone off", 5, LOOK(5),
          "Strong contrast, like dark text on a white screen, makes words easy to see."),
        Q("What is feedback?", "what users tell you about your work", "a sound when a speaker is too loud", "food that you give to a pet every day", 6, LOOK(6),
          "Feedback is what users tell you, and Hana and Leo listened to it."),
    ],
)


# ---------------------------------------------------------------- 3  Unit 7: digital divide
def map_town(x, y, near=True):
    s = rect(x, y, 260, 200, "#e6f2d8", INK, 3, 10)
    s += "".join(house(x + 50 + i * 80, y + 150, .45) for i in range(3))
    if near:
        s += router(x + 200, y + 60, .5) + waves(x + 200, y + 30, 3)
    else:
        s += tree(x + 200, y + 120, .5) + cross(x + 210, y + 40, .8)
    return s


rafi = lambda x=560: person(x, "#3aa06a", "#2c2933", False, "#a8744a")
maya = lambda x=650: person(x, "#f26b5b", "#2c2933", True, "#c98d5c")
BOOKS["who-gets-online-the-digital-divide"] = dict(
    title="Who Gets Online?", subtitle="The Digital Divide", after="design-for-everyone", unit=7,
    focus=["divide", "access", "internet", "devices", "skills", "hotspot", "fair"],
    pages=[
        "When school moved online during a long storm, Rafi joined every class from his laptop at home. His friend Maya kept missing classes.",
        "Maya's family shared one old phone among four people, and their farm was far from town, where the internet signal was weak and slow.",
        "The gap between people who have good internet access and devices and people who do not is called the digital divide.",
        "The divide is not only about wires and devices. Some people cannot afford internet plans, and some never had the chance to learn digital skills.",
        "Rafi's teacher found ways to help. The school lent Maya a laptop and a hotspot, a small box that shares an internet connection.",
        "The town also opened free Wi-Fi at the library, and volunteers taught older adults how to video call, fill out job forms, and stay safe online.",
        "Today, many things happen online, from homework to doctor visits. Closing the digital divide helps make sure everyone has a fair chance.",
    ],
    art=[
        svg(map_town(40, 80, True), map_town(380, 80, False), text(170, 330, "good access", 26, "#2e7d32"), text(510, 330, "weak access", 26, "#c0392b"), bg=BLUE),
        svg(room(), laptop(220, 320, w=260, inner=row(3, 50, 60, 80, lambda x, y: circle(x, y, 22, "#f6c99a", INK, 2)) + rect(0, 0, 1, 1, "#fff", "#fff", 0, 0)),
            rafi(480), text(220, 90, "class online", 28, "#2e7d32"), bg=BLUE, ground=FLOOR),
        svg(rect(-90, 330, 880, 210, "#c9b38f", "#c9b38f", 0, 0), house(170, 360, 1.0), tree(400, 360), phone(560, 200, s=1.4), text(560, 100, "1 phone, 4 people", 24, "#c0392b"),
            maya(320), bg=GREEN, ground="#c9b38f"),
        svg(map_town(40, 80, True), rect(320, 160, 60, 40, "#ffffff", "#ffffff", 0, 0) + arrow(320, 180, 300, 180, "#c0392b") + arrow(400, 180, 420, 180, "#c0392b"),
            map_town(420, 80, False), text(350, 340, "the digital divide", 32, "#5b3fc4"), bg=BLUE),
        svg(card(40, 80, 280, 260, "the divide", ["internet", "devices", "cost", "skills"], "#fde8b8"), grown(450, "#4f8a8b"), grown(560, "#b05ab0", "#d8d8d8", True), bg=BLUE),
        svg(room(), laptop(220, 320, w=240), rect(380, 270, 70, 44, "#3d4254", INK, 3, 8) + waves(415, 260, 3), text(415, 210, "hotspot", 24, "#2e7d32"),
            maya(560), grown(650, "#4a90d9", "#5b3a1e", True), bg=BLUE, ground=FLOOR),
        svg(rect(80, 120, 300, 230, "#c97a5a", INK, 3, 4) + poly([(60, 124), (230, 50), (400, 124)], "#9aa3b5", INK, 3) + text(230, 110, "LIBRARY", 24, "#ffffff"),
            waves(230, 200, 3), text(230, 250, "free Wi-Fi", 26, "#ffffff"), grown(500, "#7a6ab0", "#d8d8d8"), person(600, "#f4b942"), bg=GREEN),
        svg(row(4, 110, 200, 150, lambda x, y: laptop(x, y + 40, w=110)), text(340, 90, "a fair chance for everyone", 30, "#5b3fc4"), rafi(450), maya(540), bg=BLUE),
    ],
    comprehension=[
        Q("Why did school move online?", "a long storm", "a school trip", "a new teacher", 1, LOOK(1),
          "School moved online during a long storm."),
        Q("Why did Maya keep missing classes?", "her family shared one old phone and had a weak signal", "she did not like her teacher or any of her classmates", "her laptop was much too new and too fast to use", 2, LOOK(2),
          "Maya's family shared one old phone, and the internet signal was weak and slow."),
        Q("What is the digital divide?", "the gap between people with and without good internet", "a tall wall that splits a classroom into two big parts", "a math problem about dividing computers into groups", 3, LOOK(3),
          "The digital divide is the gap between people who have good internet and devices and people who do not."),
        Q("What is a hotspot?", "a small box that shares an internet connection", "a very warm, sunny spot in the town library", "a kind of very spicy hot lunch at the school", 5, LOOK(5),
          "A hotspot is a small box that shares an internet connection."),
        Q("What is the big idea of this story?", "Closing the digital divide gives everyone a fair chance", "Only people in towns need to use the internet", "Libraries should stop offering free Wi-Fi to everyone", 7, LAST,
          "Closing the digital divide helps make sure everyone has a fair chance."),
    ],
    grammar=[
        Q("‘Some people cannot ___ internet plans.’", "afford", "effort", "allow", 4, "This word means have enough money for.",
          "Afford means have enough money to pay for something.",
          T("<b>Afford</b> means have enough money to pay for something, like they cannot <b>afford</b> it.", "<b>afford</b> 负担得起、买得起，比如 they cannot <b>afford</b> it，他们付不起这个钱。")),
        Q("‘The divide is not ___ about wires and devices.’", "only", "once", "alone", 4, "This word means just.",
          "Not only means there is more than just wires and devices.",
          T("<b>Not only</b> means there is more to it than one thing.", "<b>not only</b> 不仅仅，表示还有别的原因。")),
        Q("‘The school ___ Maya a laptop.’", "lent", "lended", "lend", 5, "Lend has a special past form.",
          "Lent is the past form of lend.",
          T("<b>Lend</b> becomes <b>lent</b> in the past, not lended.", "<b>lend</b> 借出，过去式是 <b>lent</b>，不是 lended。")),
    ],
    vocabulary=[
        Q("What does access mean here?", "a way to get or use something", "a large old stone wall in the town", "a fast car race at night", 3, LOOK(3),
          "Access means a way to get or use something, like good internet."),
        Q("What are digital skills?", "knowing how to use computers and the internet", "being able to run very fast and jump very high", "drawing pictures with paint and brushes", 4, LOOK(4),
          "Digital skills mean knowing how to use computers and the internet."),
        Q("What does fair mean on page 7?", "giving everyone the same chance", "pale and very light in color", "a big show with rides and games", 7, LAST,
          "Fair here means everyone gets the same chance."),
    ],
)
