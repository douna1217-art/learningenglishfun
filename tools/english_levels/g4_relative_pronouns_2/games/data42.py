import json
L = {}
def line(k, t): L[k] = t; return k
def cap(s): return s[0].upper() + s[1:]
NOUN = "After the gap comes %s, a noun. Before a noun we use whose."
VERB = "After the gap comes %s, a verb. Before a verb we use who."
G1 = []
for i, (s, w, o, nxt, kind) in enumerate([
    ("the girl ___ hat is red", "whose", ["who", "whose"], "hat", "n"),
    ("the boy ___ plays the drums", "who", ["who", "whose"], "plays", "v"),
    ("the friend ___ pencil is green", "whose", ["who", "whose"], "pencil", "n"),
    ("___ hat is this?", "Whose", ["Who", "Whose"], "hat", "n"),
    ("Pip is the dog ___ ball is lost", "whose", ["who", "whose"], "ball", "n")]):
    id = "h%d" % i; full = s.replace("___", w); x = (NOUN if kind == "n" else VERB) % nxt
    G1.append(dict(id=id, tag="a", s=s, w=w, o=o, a=o.index(w), q="Look at the next word. Who or whose? Tap it!", qzh="看空格后面的词。选 who 还是 whose？", k=line("q1", "Look at the next word. Who or whose? Tap it!"), vt=full, ro=o, ra=w, xen=x, xzh="后面是名词用 whose，是动词用 who。"))
    line("ok_" + id, "Yes! " + cap(full) + ("" if full.endswith("?") else ".")); line("x_" + id, x)
G2 = []
for i, (s, w, prep) in enumerate([
    ("the friend to ___ I wrote", "whom", "to"),
    ("the friend ___ wrote to me", "who", None),
    ("the teacher for ___ we made a cake", "whom", "for"),
    ("the friend ___ lives next door", "who", None),
    ("the girl with ___ I dance", "whom", "with")]):
    id = "m%d" % i; full = s.replace("___", w)
    x = ("Look! The word %s stands before the gap. After %s we use whom." % (prep, prep)) if prep else "There is no to, for or with before the gap. Here we use who."
    G2.append(dict(id=id, tag="b", s=s, w=w, o=["who", "whom"], a=["who", "whom"].index(w), q="Is there to, for or with before the gap? Tap a mailbox!", qzh="空格前面有没有 to、for、with？点一个邮筒！", k=line("q2", "Is there to, for or with before the gap? Tap a mailbox!"), vt=full, ro=["who", "whom"], ra=w, xen=x, xzh="to / for / with 后面用 whom，没有就用 who。"))
    line("ok_" + id, "Yes! " + cap(full) + "."); line("x_" + id, x)
G3 = [
    dict(id="w0", a1="The boy is sad.", a2="His kite is stuck.", find=1, o=["The boy whose kite is stuck is sad.", "The boy whose his kite is stuck is sad."], a=0, res="The boy whose kite is stuck is sad.", lab="WELD", q="Which sentence comes out right? Tap it!", qzh="哪一句合对了？", x="His must go. Whose takes its place."),
    dict(id="w1", a1="This is the girl.", a2="Her cat is lost.", o=["who", "whose"], a=1, res="This is the girl whose cat is lost.", lab="WELD", q="Her goes away. Which word takes its place? Tap it!", qzh="her 走了，哪个词来代替它？", x=NOUN % "cat"),
    dict(id="w2", a1="The friends are here.", a2="Their bus was late.", o=["who", "whose"], a=1, res="The friends whose bus was late are here.", lab="WELD", q="Their goes away. Which word takes its place? Tap it!", qzh="their 走了，哪个词来代替它？", x=NOUN % "bus"),
    dict(id="w3", out="The boy whose dogs ___ hungry ___ my brother.", o=["are … is", "is … are"], a=0, res="The boy whose dogs are hungry is my brother.", lab="TWO VERBS", q="Two gaps, two verbs. Tap the right pair!", qzh="两个空，两个动词。点对的一组！", x="Dogs means more than one: dogs are. The boy is one person: the boy is."),
    dict(id="w4", out="Yesterday, the girl whose cats ___ asleep ___ happy.", o=["were … was", "was … were"], a=0, res="Yesterday, the girl whose cats were asleep was happy.", lab="YESTERDAY", q="Two gaps, two verbs. Tap the right pair!", qzh="两个空，两个动词。点对的一组！", x="Cats means more than one: cats were. The girl is one person: the girl was."),
]
for it in G3:
    it.update(tag="c", k=line("q3_" + it["id"], it["q"]), vt=it["res"], ro=it["o"], ra=it["o"][it["a"]], xen=it["x"], xzh="再看一看！")
    line("ok_" + it["id"], "Yes! " + it["res"]); line("x_" + it["id"], it["x"])
G4 = []
for i, (card, scene, a, xs, okt) in enumerate([
    ("To the friend whose dog Mo walks", "dog", 0, [None, "Mo walks the dog. Whose dog means the owner of the dog. Give it to the owner.", "Ben walks Rex today. Mo walks Pip. Who is the owner of Pip?"], "Mia is the friend whose dog Mo walks."),
    ("To the friend who walks Mia's dog", "dog", 1, ["Mia is the owner. Who walks means the person who walks the dog.", None, "Ben walks Rex, not Pip. Who walks Mia's dog?"], "Mo is the friend who walks Mia's dog."),
    ("To the girl whose bike Kim fixed", "bike", 0, [None, "Kim fixed the bike. Whose bike means the owner of the bike.", "Lily has no bike. Find the owner of the bike."], "Ava is the girl whose bike Kim fixed."),
    ("To the girl who fixed Ava's bike", "bike", 1, ["Ava is the owner. Who fixed means the person who fixed it.", None, "Lily has no wrench. Who fixed Ava's bike?"], "Kim is the girl who fixed Ava's bike."),
    ("Mia is the friend ___ pencil is green.", "snt", 0, [None, NOUN % "pencil", "Her must go. Whose takes its place."], "Mia is the friend whose pencil is green.")]):
    id = "r%d" % i
    q = "Which sentence is right? Tap it!" if scene == "snt" else "Read the postcard. Tap the right friend!"
    qzh = "哪一句对？点一下！" if scene == "snt" else "读明信片，点对的人！"
    o = ["Mia is the friend whose pencil is green.", "Mia is the friend who pencil is green.", "Mia is the friend whose her pencil is green."] if scene == "snt" else {"dog": ["Mia", "Mo", "Ben"], "bike": ["Ava", "Kim", "Lily"]}[scene]
    G4.append(dict(id=id, tag="d", card=card, scene=scene, o=o, a=a, xs=xs, q=q, qzh=qzh, k=line("q4_" + id, q), vt=okt, ro=o, ra=o[a]))
    line("ok_" + id, "Yes! " + okt)
    for j, x in enumerate(xs):
        if x: line("x%d_%s" % (j, id), x)
G5 = []
for i, (pre, bad, post, o, a, x) in enumerate([
    ("To the boy ", "whose his kite", " is stuck", ["whose kite", "who his kite"], 0, "His must go. Whose takes its place: whose kite."),
    ("the friend ", "with who", " I walk home", ["with whom", "with whose"], 0, "After with we use whom: with whom."),
    ("Bolt is the robot ", "which forgot", " everyone", ["who forgot", "whose forgot"], 0, "Bolt has a name and talks like a person. We use who.")]):
    id = "f%d" % i; good = pre + o[a] + post
    G5.append(dict(id=id, tag="e", pre=pre, bad=bad, post=post, o=o, a=a, q="Fix Mia's postcard. Tap the right words!", qzh="帮 Mia 改明信片，点正确的说法！", k=line("q5", "Fix Mia's postcard. Tap the right words!"), vt=good, ro=o, ra=o[a], xen=x, xzh="再看一看！"))
    line("ok_" + id, "Yes! " + cap(good) + "."); line("x_" + id, x)
for g in (G1, G2, G3, G4, G5):
    for it in g: assert 0 <= it["a"] < len(it["o"])
line("fin1", "Every thing went back to its owner!"); line("fin2", "Every postcard is in the right mailbox!"); line("fin3", "The welding machine works!"); line("fin4", "Every friend got the right postcard! One more job: Mia's last postcard.")
line("song_plain", "Whose plus a thing, who plus a doing! To whom, for whom, with whom, ring-a-ding! The boy whose kite is stuck, the friend with whom I walk!")
D = dict(G1=G1, G2=G2, G3=G3, G4=G4, G5=G5, X={})
json.dump(D, open("data.json", "w"), ensure_ascii=False)
open("lines.txt", "w").write("".join("%s|t|%s\n" % (k, t.replace("___", "...")) for k, t in L.items()))
print(len(L), "lines", [len(D[g]) for g in ["G1", "G2", "G3", "G4", "G5"]])
