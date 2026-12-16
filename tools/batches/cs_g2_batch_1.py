"""Grade 2 Computer Science, batch 1: three books so every Grade 2 unit has three (2026-12).
Build: python3 tools/math_book.py check|build|register tools/batches/cs_g2_batch_1.py"""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, text, circle, rect, poly, line, row
from cs_art import tablet, laptop, monitor, robot, check_mark, cross, arrow, bars, grid, house, sun, tree, INK

SHELF, MODULE, UNIT_VAR = "cs", "CS & AI", "CS_UNIT"
TEMPLATE = "show-the-data"
GRADE, BAND, MINUTES = "Grade 2", "Growing Reader", "8 min"
BOOKS = {}

CREAM, BLUE, GREEN, PINK, LILAC, SAND = "#fdf3e1", "#e6f2fb", "#eef8de", "#fbe9f0", "#efeafb", "#f7efe2"
FLOOR = "#e8d8bf"
room = lambda c=FLOOR: rect(-90, 380, 880, 160, c, c, 0, 0)


def person(x, shirt, hair="#5b3a1e", long_hair=False, skin="#f6c99a"):
    return kid(x, 400, shirt, hair, skin, 1.4, long_hair=long_hair)


def grown(x, shirt, hair="#2c2933", long_hair=False, skin="#e0a878"):
    return kid(x, 370, shirt, hair, skin, 1.9, "#5a4a3a", long_hair)


# ---------------------------------------------------------------- 1  Unit 3: Data
def board(x, y, w, h, inner):
    return rect(x, y, w, h, "#ffffff", INK, 3, 8) + '<g transform="translate(%d,%d)">%s</g>' % (x, y, inner)


def trip_graph():
    return board(60, 60, 400, 300, bars(60, 250, [12, 7, 5], w=70, gap=40, unit=15, labels=["zoo", "farm", "museum"])
                 + text(200, 40, "Class Trip Votes", 24, INK))


def rain_graph(hi=False):
    g = bars(60, 250, [9, 6, 2], ("#9aa3b5", "#9aa3b5", "#4fc26b" if hi else "#9aa3b5"), w=70, gap=40, unit=18, labels=["March", "April", "May"])
    return board(60, 60, 400, 300, g + text(200, 40, "Rainy Days", 24, INK))


def crowd_graph():
    return board(60, 60, 400, 300, bars(90, 250, [4, 10], ("#4fc26b", "#f26b5b"), w=90, gap=60, unit=17, labels=["Friday", "Saturday"])
                 + text(200, 40, "Zoo Visitors", 24, INK))


park = lambda x=620: grown(x, "#4f8a8b", "#2c2933", False, "#c98d5c")
ava = lambda x=560: person(x, "#e65a7a", "#2c2933", True)
BOOKS["data-helps-us-decide"] = dict(
    title="Data Helps Us Decide", subtitle="Planning a Class Trip", after="show-the-data", unit=3,
    focus=["data", "decide", "guess", "collect", "graph", "fewest", "crowded", "patterns"],
    pages=[
        "Room 12 could take one class trip this spring. Should they go to the zoo, the farm, or the science museum?",
        "‘Let's not just guess,’ said Mr. Park. ‘Let's collect data and use it to decide.’",
        "Each student voted once. The bar graph showed 12 votes for the zoo, 7 for the farm, and 5 for the museum.",
        "Next, they needed a day. Ava looked at weather data from last spring to find the month with the fewest rainy days.",
        "March had 9 rainy days, April had 6, and May had only 2. May looked like the best choice.",
        "The class also checked the zoo's data. Fridays were less crowded than Saturdays, so they picked a Friday in May.",
        "Data helped Room 12 make a smart choice. When you need to decide, collect data, look for patterns, and then choose.",
    ],
    art=[
        svg(trip_graph(), ava(560), park(640), bg=CREAM),
        svg(room(), board(60, 60, 400, 260, text(200, 80, "zoo", 34, INK) + text(200, 150, "farm", 34, INK) + text(200, 220, "science museum", 34, INK)),
            text(560, 80, "Which one?", 30, "#c0392b"), ava(540), person(620, "#3aa06a"), bg=CREAM, ground=FLOOR),
        svg(room(), park(560), text(260, 120, "Don't just guess.", 34, "#c0392b"), text(260, 200, "Collect data!", 34, "#2e7d32"), ava(420), bg=CREAM, ground=FLOOR),
        svg(trip_graph(), check_mark(170, 122, .7), ava(580), bg=CREAM),
        svg(laptop(260, 330, w=300, inner=rect(0, 0, 280, 166, "#ffffff", INK, 0, 0) + text(140, 40, "Weather last spring", 20, INK)
                   + row(6, 40, 100, 40, lambda x, y: circle(x, y, 14, "#9aa3b5", INK, 2) + line(x - 6, y + 20, x - 10, y + 34, "#4a90d9", 3))),
            ava(560), bg=BLUE),
        svg(rain_graph(True), text(550, 120, "May", 34, "#2e7d32"), ava(580), bg=BLUE),
        svg(crowd_graph(), text(560, 120, "less crowded", 26, "#2e7d32"), park(620), bg=CREAM),
        svg('<g transform="translate(-40,0) scale(.6)">' + trip_graph() + "</g>", '<g transform="translate(220,0) scale(.6)">' + rain_graph(True) + "</g>",
            '<g transform="translate(480,0) scale(.6)">' + crowd_graph() + "</g>", text(350, 250, "collect, look, choose", 34, "#5b3fc4"),
            ava(360), person(450, "#3aa06a"), park(550), bg=CREAM),
    ],
    comprehension=[
        Q("What did Room 12 need to choose?", "a place for a class trip", "a name for the new class pet", "a game for indoor recess", 1, LOOK(1),
          "Room 12 could take one class trip and had to choose where to go."),
        Q("How many votes did the zoo get?", "12", "17", "5", 3, LOOK(3),
          "The bar graph showed 12 votes for the zoo."),
        Q("Why did Ava look at weather data?", "to find the month with the fewest rainy days", "to learn how animals stay warm in winter", "to pick the hottest day of the whole year", 4, LOOK(4),
          "Ava looked at weather data to find the month with the fewest rainy days."),
        Q("Why did the class pick a Friday?", "Fridays were less crowded at the zoo", "Mr. Park likes Fridays the best of all", "the zoo is closed on every Saturday", 6, LOOK(6),
          "The zoo's data showed Fridays were less crowded than Saturdays."),
        Q("What is the big idea of this story?", "Collect data and look for patterns to decide", "Always pick the zoo for every class trip", "Guessing is always the best way to make a choice", 7, LAST,
          "When you need to decide, collect data, look for patterns, and then choose."),
    ],
    grammar=[
        Q("‘Fridays were ___ crowded than Saturdays.’", "less", "least", "lesser", 6, "This word compares two things.",
          "Less compares two days, and Fridays had fewer people.",
          T("Use <b>less</b> with <b>than</b> to compare two things, like <b>less</b> crowded <b>than</b> Saturdays.", "<b>less ... than</b> 用来比较两样东西，表示比……少，比如 <b>less</b> crowded <b>than</b> Saturdays，比周六人少。")),
        Q("‘Ava wanted the month with the ___ rainy days.’", "fewest", "fewer", "few", 4, "Compare all the months, not just two.",
          "Fewest means the smallest number of all the months.",
          T("Use <b>fewest</b> to compare three or more, like the <b>fewest</b> rainy days.", "比较三个或更多时用 <b>fewest</b>，表示最少，比如 the <b>fewest</b> rainy days，下雨天最少。")),
        Q("‘Each student ___ once.’", "voted", "votes", "voting", 3, "This happened in the past.",
          "Voted tells us each student did it in the past.",
          T("Add <b>d</b> or <b>ed</b> for the past, like <b>vote</b> and <b>voted</b>.", "加上 <b>-d</b> 或 <b>-ed</b> 表示过去，比如 <b>vote</b> 投票，<b>voted</b> 投了票。")),
    ],
    vocabulary=[
        Q("What does decide mean?", "make a choice", "draw a big picture", "take a nap", 2, LOOK(2),
          "To decide means to make a choice. Mr. Park said to use data, not just guess."),
        Q("What does crowded mean?", "full of people", "very quiet", "closed all day long", 6, LOOK(6),
          "Crowded means full of people, and Saturdays at the zoo were more crowded."),
        Q("What is a pattern?", "something that happens again and again", "a type of rainy weather in May", "a ticket for the class trip to the zoo", 7, LAST,
          "A pattern is something that happens again and again, and you can find patterns in data."),
    ],
)


# ---------------------------------------------------------------- 2  Unit 6: AI (robot vacuum)
def vac(x, y, s=1.0, arrow_=None):
    g = ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + '<ellipse cx="0" cy="10" rx="56" ry="18" fill="#5b6478" stroke="%s" stroke-width="3"/>' % INK
         + '<ellipse cx="0" cy="0" rx="56" ry="18" fill="#9aa3b5" stroke="%s" stroke-width="3"/>' % INK + circle(0, -2, 8, "#4fc26b", INK, 2)
         + rect(-46, -6, 14, 10, "#2f3342", INK, 1.5, 3) + "</g>")
    return g


def floor_plan(path=False, mapped=False):
    s = rect(40, 40, 440, 320, "#fffdf6", INK, 5, 0) + rect(60, 60, 130, 70, "#c97a5a", INK, 3, 10) + text(125, 104, "sofa", 22, "#ffffff")
    s += rect(300, 220, 120, 80, "#c99a64", INK, 3, 4) + text(360, 268, "table", 22, INK) + rect(400, 60, 60, 60, "#9aa3b5", INK, 3, 4)
    if mapped:
        s = s.replace('fill="#fffdf6"', 'fill="#e6f2fb"')
    if path:
        s += ('<polyline points="90,180 260,180 260,90 360,90 360,180 450,180 450,330 90,330 90,180" fill="none" stroke="#3aa55c" stroke-width="7" '
              'stroke-linecap="round" stroke-linejoin="round"/>')
    return s


def chair(x, y):
    return rect(x - 30, y - 90, 12, 120, "#c99a64", INK, 3, 3) + rect(x - 30, y - 10, 70, 14, "#c99a64", INK, 3, 3) + rect(x + 28, y, 12, 30, "#c99a64", INK, 3, 3)


def stairs(x, y):
    return poly([(x, y), (x + 260, y), (x + 260, y + 160), (x, y + 160)], "#d8c8b0", INK, 3) + "".join(
        line(x, y + 40 * i, x + 260, y + 40 * i, INK, 3) for i in range(1, 4))


gpa = lambda x=600: grown(x, "#7a6ab0", "#d8d8d8")
max_ = lambda x=520: person(x, "#f4b942", "#2c2933", False, "#c98d5c")
dust = lambda x, y: "".join(circle(x + dx, y + dy, 4, "#9a8a7a", "#9a8a7a", 1) for dx, dy in [(0, 0), (14, 6), (-10, 8), (6, -6)])
BOOKS["how-a-robot-vacuum-finds-its-way"] = dict(
    title="How a Robot Vacuum Finds Its Way", subtitle="Sensors, Maps, and Smart Choices", after="computers-that-learn", unit=6,
    focus=["robot", "sensors", "bump", "edge", "map", "path", "plan", "notice"],
    pages=[
        "Grandpa got a robot vacuum. It rolls around the house and sucks up dust all by itself.",
        "The robot has sensors. Sensors are like eyes and ears that help it notice what is around it.",
        "When the robot bumps into a chair, a bump sensor tells it to stop, turn, and try a new way.",
        "A sensor under the robot can see the edge of the stairs, so the robot does not fall down.",
        "As it cleans, the robot makes a map of each room. It remembers where the walls and the sofa are.",
        "The next time, the robot uses its map to plan a faster path. It does not miss a spot.",
        "The robot uses sensors to notice the world and a map to make smart choices. That is how it finds its way.",
    ],
    art=[
        svg(floor_plan(True, True), vac(90, 180, .7), max_(580), gpa(660), bg=SAND),
        svg(room(), vac(260, 400), dust(380, 410), dust(450, 400), max_(520), gpa(620), bg=SAND, ground=FLOOR),
        svg(room(), vac(300, 380, 1.6), text(220, 300, "sensor", 26, "#c0392b"), arrow(220, 310, 230, 360, "#c0392b"),
            text(300, 150, "What is around me?", 30, "#5b3fc4"), max_(560), bg=SAND, ground=FLOOR),
        svg(room(), chair(220, 370), vac(330, 400), text(260, 260, "BUMP!", 32, "#c0392b"), arrow(350, 330, 450, 330, "#3aa55c"), text(470, 300, "turn", 26, "#2e7d32"),
            max_(600), bg=SAND, ground=FLOOR),
        svg(room(), stairs(360, 380), vac(260, 380), text(360, 300, "edge!", 32, "#c0392b"), line(360, 330, 360, 375, "#c0392b", 5), gpa(120), bg=SAND, ground=FLOOR),
        svg('<g transform="translate(0,40)">' + floor_plan(False, True) + vac(90, 180, .7) + "</g>", text(260, 60, "the robot's map", 26, "#5b3fc4"), max_(590), bg=SAND),
        svg('<g transform="translate(0,40)">' + floor_plan(True, True) + vac(90, 180, .7) + "</g>", text(260, 60, "a faster path", 26, "#2e7d32"), max_(590), bg=SAND),
        svg(robot(150, 350, s=1.2), text(380, 160, "sensors + map", 36, "#5b3fc4"), text(380, 220, "= smart choices", 36, "#2e7d32"), vac(400, 380, 1.2), gpa(620), bg=SAND),
    ],
    comprehension=[
        Q("What does Grandpa's robot vacuum do?", "rolls around and sucks up dust", "cooks dinner for the family", "reads stories out loud at night", 1, LOOK(1),
          "The robot rolls around the house and sucks up dust all by itself."),
        Q("What are sensors like?", "eyes and ears", "wheels and tires", "plates and cups", 2, LOOK(2),
          "Sensors are like eyes and ears that help the robot notice what is around it."),
        Q("What happens when the robot bumps into a chair?", "it stops, turns, and tries a new way", "it stops working and needs help", "it pushes the chair across the room", 3, LOOK(3),
          "A bump sensor tells it to stop, turn, and try a new way."),
        Q("How does the robot keep from falling down the stairs?", "a sensor sees the edge of the stairs", "Grandpa carries it up and down", "it rolls very slowly near the sofa", 4, LOOK(4),
          "A sensor under the robot can see the edge of the stairs."),
        Q("What is the big idea of this story?", "The robot uses sensors and a map to find its way", "Robots can clean a house without any help at all", "Grandpa does not like to clean the house", 7, LAST,
          "The robot uses sensors to notice the world and a map to make smart choices."),
    ],
    grammar=[
        Q("‘A sensor sees the edge, ___ the robot does not fall down.’", "so", "or", "but", 4, "The second part tells what happens because of the first part.",
          "So tells the result, because the sensor sees the edge, the robot does not fall.",
          T("Use <b>so</b> to tell what happens because of something, like it sees the edge, <b>so</b> it does not fall.", "<b>so</b> 所以，表示结果，比如 it sees the edge, <b>so</b> it does not fall，它看到了台阶边，所以不会掉下去。")),
        Q("‘The robot uses its map to plan a ___ path.’", "faster", "fast", "fastest", 6, "This word compares the new path with the old one.",
          "Faster compares two paths, and the new one takes less time.",
          T("Add <b>er</b> to compare two things, like <b>fast</b> and <b>faster</b>.", "比较两样东西时加 <b>-er</b>，比如 <b>fast</b> 快，<b>faster</b> 更快。")),
        Q("‘It ___ not miss a spot.’", "does", "do", "done", 6, "It is one robot, so pick the word for one.",
          "Does goes with it, so we say it does not miss a spot.",
          T("With <b>it</b>, <b>he</b>, or <b>she</b>, say <b>does not</b>, like it <b>does not</b> miss a spot.", "主语是 <b>it</b>、<b>he</b>、<b>she</b> 时，用 <b>does not</b> 表示不，比如 it <b>does not</b> miss a spot，它一处都不会漏。")),
    ],
    vocabulary=[
        Q("What is a sensor?", "a part that helps a robot notice things", "a soft pillow on the sofa", "a button that turns on all the lights in the house", 2, LOOK(2),
          "A sensor helps the robot notice what is around it, like eyes and ears."),
        Q("What is an edge?", "the place where something ends", "the middle of a big room", "a kind of game that robots play", 4, LOOK(4),
          "An edge is the place where something ends, like the edge of the stairs."),
        Q("What is a path?", "the way you go from place to place", "a dusty corner of the room", "a picture of the house and yard", 6, LOOK(6),
          "A path is the way you go, and the robot plans a faster path."),
    ],
)


# ---------------------------------------------------------------- 3  Unit 6: AI (good examples)
def fruit(x, y, kind, s=1.0):
    c = {"red": "#e0373f", "green": "#8cc63f", "yellow": "#ffd23f", "orange": "#f59a23"}[kind]
    if kind == "orange":
        return circle(x, y, 20 * s, c, INK, 2) + circle(x - 6 * s, y - 6 * s, 2, "#c06a10", "#c06a10", 1)
    return circle(x, y, 20 * s, c, INK, 2) + line(x, y - 18 * s, x + 4, y - 30 * s, "#8a5a2b", 3) + '<ellipse cx="%d" cy="%d" rx="8" ry="4" fill="#3aa55c"/>' % (x + 10 * s, y - 26 * s)


def tag(x, y, word, ok=True):
    return rect(x - 46, y - 16, 92, 32, "#fff6d8", INK, 2, 8) + text(x, y + 7, word, 18, "#2e7d32" if ok else "#c0392b")


def screen_guess(x, y, kind, said, ok):
    return (monitor(x, y, w=230, inner=rect(0, 0, 210, 141, "#ffffff", INK, 0, 0) + fruit(105, 60, kind, 1.8)
                    + text(105, 128, "‘" + said + "’", 22, "#2e7d32" if ok else "#c0392b")) + (check_mark(x + 140, y - 60) if ok else cross(x + 140, y - 60)))


mia = lambda x=520: person(x, "#9a6ad0", "#8a4a1e", True)
leo = lambda x=600: person(x, "#3aa06a")
BOOKS["teach-a-computer-with-good-examples"] = dict(
    title="Teach a Computer with Good Examples", subtitle="Many Kinds and Correct Labels", after="how-a-robot-vacuum-finds-its-way", unit=6,
    focus=["teach", "examples", "label", "confused", "kinds", "correct", "fixed"],
    pages=[
        "Mia and Leo wanted to teach a computer to tell apples from oranges.",
        "To teach a computer, you show it lots of examples. You also give each example the right label.",
        "Leo only showed it red apples. Then the computer saw a green apple and said ‘orange.’ It was confused!",
        "‘Our examples were not good enough,’ said Mia. ‘We need to show it many kinds of apples.’",
        "They added red, green, and yellow apples. Some were big, some were small, and some were in the shade.",
        "They also checked every label. One apple had the label ‘orange’ by mistake, so they fixed it.",
        "Now the computer was right most of the time. Good examples, with many kinds and correct labels, help a computer learn.",
    ],
    art=[
        svg(screen_guess(230, 280, "green", "apple", True), row(3, 70, 400, 50, lambda x, y: fruit(x, y, "red")), mia(500), leo(590), bg=GREEN),
        svg(row(3, 120, 180, 70, lambda x, y: fruit(x, y, "red", 1.4)), row(3, 120, 300, 70, lambda x, y: fruit(x, y, "orange", 1.4)),
            text(250, 90, "apples or oranges?", 30, "#5b3fc4"), mia(500), leo(590), bg=GREEN),
        svg(row(3, 110, 160, 110, lambda x, y: fruit(x, y, "red", 1.3) + tag(x, y + 60, "apple")),
            row(2, 160, 320, 110, lambda x, y: fruit(x, y, "orange", 1.3) + tag(x, y + 60, "orange")), text(220, 60, "examples + labels", 30, "#5b3fc4"),
            mia(540), bg=GREEN),
        svg(screen_guess(240, 280, "green", "orange", False), text(520, 120, "Huh?", 32, "#c0392b"), leo(560), bg=GREEN),
        svg(row(3, 140, 200, 90, lambda x, y: fruit(x, y, "red", 1.3)), text(240, 120, "only red apples", 28, "#c0392b"), mia(500), leo(590), bg=GREEN),
        svg(fruit(90, 160, "red", 1.6) + fruit(190, 160, "green", 1.6) + fruit(290, 160, "yellow", 1.6) + fruit(120, 280, "red", .9)
            + fruit(220, 280, "green", 2.1) + rect(270, 240, 100, 90, "#c8d0c0", "#c8d0c0", 0, 10) + fruit(320, 285, "yellow", 1.4),
            text(240, 60, "many kinds", 30, "#2e7d32"), mia(500), leo(590), bg=GREEN),
        svg(fruit(150, 200, "green", 1.6), tag(150, 270, "orange", False), cross(250, 270), arrow(300, 230, 360, 230, "#4a90d9"),
            fruit(430, 200, "green", 1.6), tag(430, 270, "apple"), check_mark(530, 270), leo(620), bg=GREEN),
        svg(screen_guess(240, 280, "green", "apple", True), row(3, 520, 150, 60, lambda x, y: fruit(x, y, ["red", "green", "yellow"][(x - 520) // 60])),
            mia(500), leo(600), bg=GREEN),
    ],
    comprehension=[
        Q("What did Mia and Leo want to teach the computer?", "to tell apples from oranges", "to draw pictures of fruit", "to count all the apples in a big box", 1, LOOK(1),
          "They wanted to teach a computer to tell apples from oranges."),
        Q("What do you give each example?", "the right label", "a big hug", "a new color", 2, LOOK(2),
          "You give each example the right label."),
        Q("Why did the computer call a green apple an orange?", "it had only seen red apples", "the green apple was very, very round", "Mia told it to say orange", 3, LOOK(3),
          "Leo only showed it red apples, so it was confused by a green apple."),
        Q("What mistake did they fix?", "an apple with the label orange", "an orange with no color", "a computer with no screen", 6, LOOK(6),
          "One apple had the label orange by mistake, so they fixed it."),
        Q("What is the big idea of this story?", "Many kinds and correct labels help a computer learn", "Computers can never tell apples from oranges", "Red apples are the only real kind of apple to grow on trees", 7, LAST,
          "Good examples, with many kinds and correct labels, help a computer learn."),
    ],
    grammar=[
        Q("‘Leo ___ showed it red apples.’", "only", "once", "over", 3, "This word means nothing else.",
          "Only means nothing else, so Leo showed red apples and no other kinds.",
          T("<b>Only</b> means nothing else, like he <b>only</b> showed red apples.", "<b>only</b> 只，表示没有别的，比如 he <b>only</b> showed red apples，他只给电脑看了红苹果。")),
        Q("‘One apple had the wrong label, ___ they fixed it.’", "so", "or", "if", 6, "The second part tells what they did because of the first part.",
          "So tells what they did because the label was wrong.",
          T("Use <b>so</b> to tell what happens next because of something, like it was wrong, <b>so</b> they fixed it.", "<b>so</b> 所以，表示因此做了什么，比如 it was wrong, <b>so</b> they fixed it，标签错了，所以他们改正了。")),
        Q("‘Some were big, and some were ___.’", "small", "smaller", "smallest", 5, "This word is the opposite of big.",
          "Small is the opposite of big, and the story shows both.",
          T("<b>Big</b> and <b>small</b> are opposites, words that mean very different things.", "<b>big</b> 大和 <b>small</b> 小是一对反义词，意思正好相反。")),
    ],
    vocabulary=[
        Q("What is a label?", "a name that tells what something is", "a sticker that makes fruit shiny", "a picture of a tall tree with apples", 2, LOOK(2),
          "You give each example the right label, a name that tells what it is."),
        Q("What does confused mean?", "mixed up and not sure", "happy and full", "fast and very, very strong", 3, LOOK(3),
          "Confused means mixed up and not sure, like the computer with the green apple."),
        Q("What does kinds mean in many kinds of apples?", "different types", "big boxes", "nice friends", 4, LOOK(4),
          "Mia said they need many kinds of apples, which means different types."),
    ],
)
